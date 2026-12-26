import { useEffect, useMemo, useState } from 'react'
import { api } from './api'
import { Search, ShoppingBag, Heart, UserRound, Plus, Minus, Trash2, Utensils, LogOut, Package, X, ShieldCheck } from 'lucide-react'

const demoFoods = [
  {id:1,name:'Classic Veg Burger',category:'Burgers',description:'Crispy patty, fresh lettuce and our signature sauce.',price:129,image:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=700',rating:4.6,tag:'Bestseller'},
  {id:2,name:'Paneer Tikka Pizza',category:'Pizza',description:'Smoky paneer, peppers and mozzarella on a crisp base.',price:249,image:'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700',rating:4.8,tag:'Popular'},
  {id:3,name:'Masala Dosa',category:'South Indian',description:'Golden dosa served with sambar and coconut chutney.',price:99,image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgERxSWr9PodoyYgdolDw0-48TCcNauDdweS136D8XKRNaWodhDx0t0t_Dnu6tqB51AZrEqPJy4xnBiLp7FJa34b03nI-qGkgELVnF7VQ&s=10',rating:4.7,tag:'Classic'},
  {id:4,name:'Chicken Biryani',category:'Biryani',description:'Aromatic basmati rice with flavourful spices.',price:219,image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDVOj-sRqEKkU341lcL1-ull00RxIWiIRku9dXSdxKbf1lzNQYHo_IsXA&s=10',rating:4.9,tag:'Chef pick'},
  {id:5,name:'Alfredo Pasta',category:'Pasta',description:'Creamy white sauce pasta with herbs and parmesan.',price:189,image:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700',rating:4.5,tag:''},
  {id:6,name:'Chocolate Brownie',category:'Desserts',description:'Warm, fudgy chocolate brownie for a sweet finish.',price:89,image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700',rating:4.8,tag:''},
  {id:7,name:'Fresh Lime Cooler',category:'Drinks',description:'Refreshing lime drink with a hint of mint.',price:69,image:'https://www.whiskaffair.com/wp-content/uploads/2022/04/Mint-Cooler-Step-9.jpg',rating:4.4,tag:''},
  {id:8,name:'Crispy French Fries',category:'Sides',description:'Golden, crunchy fries with a sprinkle of seasoning.',price:79,image:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700',rating:4.6,tag:''}
]
const categories = ['All','Burgers','Pizza','South Indian','Biryani','Pasta','Desserts','Drinks','Sides']
const money = n => `₹${Number(n).toFixed(0)}`

export default function App() {
  const [products,setProducts] = useState(demoFoods)
  const [user,setUser] = useState(() => JSON.parse(localStorage.getItem('qb-user') || 'null'))
  const [cart,setCart] = useState(() => JSON.parse(localStorage.getItem('qb-cart') || '{}'))
  const [wish,setWish] = useState(() => JSON.parse(localStorage.getItem('qb-wish') || '[]'))
  const [orders,setOrders] = useState([])
  const [page,setPage] = useState('home')
  const [category,setCategory] = useState('All')
  const [query,setQuery] = useState('')
  const [modal,setModal] = useState('')
  const [notice,setNotice] = useState('')
  const [auth,setAuth] = useState({name:'',email:'',password:''})
  const [checkout,setCheckout] = useState({address:'',phone:'',payment:'Cash on Delivery'})
  const [adminForm,setAdminForm] = useState({name:'',category:'Burgers',description:'',price:'',image:''})
  const [busy,setBusy] = useState(false)

  useEffect(() => { api.products().then(data => { if(data?.length) setProducts(data) }).catch(()=>{}) }, [])
  useEffect(() => { localStorage.setItem('qb-cart',JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('qb-wish',JSON.stringify(wish)) }, [wish])
  useEffect(() => { if(user) { localStorage.setItem('qb-user',JSON.stringify(user)); api.orders(user.id).then(setOrders).catch(()=>{}) } else localStorage.removeItem('qb-user') }, [user])
  const filtered = useMemo(() => products.filter(p => (category==='All'||p.category===category) && `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())),[products,category,query])
  const cartItems = Object.entries(cart).map(([id,qty]) => ({product:products.find(p=>String(p.id)===id),qty})).filter(x=>x.product)
  const total = cartItems.reduce((s,x)=>s+Number(x.product.price)*x.qty,0)
  const count = Object.values(cart).reduce((s,n)=>s+n,0)
  const flash = msg => { setNotice(msg); setTimeout(()=>setNotice(''),2600) }
  const changeQty = (id,delta) => setCart(old=>{const n={...old};n[id]=(n[id]||0)+delta;if(n[id]<=0)delete n[id];return n})
  const toggleWish = async p => {
    if(!user) { setModal('login'); return }
    const exists=wish.includes(p.id)
    setWish(old=>exists?old.filter(x=>x!==p.id):[...old,p.id])
    try { exists?await api.removeWish(user.id,p.id):await api.addWish(user.id,p.id) } catch {}
    flash(exists?'Removed from wishlist':'Added to wishlist')
  }
  const submitAuth = async e => {
    e.preventDefault(); setBusy(true)
    try {
      const data = modal==='register' ? await api.register(auth) : await api.login({email:auth.email,password:auth.password})
      setUser(data); setModal(''); setAuth({name:'',email:'',password:''}); flash(`Welcome${data.name?' '+data.name:''}!`)
    } catch(err) { flash(`${err.message}. Is the backend running?`) }
    finally { setBusy(false) }
  }
  const placeOrder = async e => {
    e.preventDefault()
    if(!user) { setModal('login'); return }
    setBusy(true)
    const payload={userId:user.id,customerName:user.name,address:checkout.address,phone:checkout.phone,paymentMethod:checkout.payment,items:cartItems.map(x=>({productId:x.product.id,quantity:x.qty}))}
    try {
      const order=await api.placeOrder(payload); setOrders(old=>[order,...old]); setCart({}); setPage('orders'); flash('Your order has been placed!')
    } catch(err) { flash(`Could not place order: ${err.message}`) }
    finally { setBusy(false) }
  }
  const logout=()=>{setUser(null);setPage('home');flash('You have been logged out')}
  const addAdminProduct=async e=>{e.preventDefault();try{const p=await api.addProduct({...adminForm,price:Number(adminForm.price)});setProducts(old=>[p,...old]);setAdminForm({name:'',category:'Burgers',description:'',price:'',image:''});flash('Product added')}catch{flash('Admin API unavailable. Start backend first.')}}

  return <div className="app">
    <header className="topbar"><a className="brand" onClick={()=>setPage('home')}><span className="brand-icon"><Utensils size={21}/></span>Quick<span>Bite</span></a>
      <nav><button className={page==='home'?'active':''} onClick={()=>setPage('home')}>Home</button><button className={page==='orders'?'active':''} onClick={()=>user?setPage('orders'):setModal('login')}>My Orders</button></nav>
      <div className="head-actions"><label className="search"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);setPage('home')}} placeholder="Search food..."/></label><button className="icon-btn" onClick={()=>user?setPage('wishlist'):setModal('login')} title="Wishlist"><Heart size={20}/>{wish.length>0&&<i>{wish.length}</i>}</button><button className="icon-btn cart-btn" onClick={()=>setPage('cart')} title="Cart"><ShoppingBag size={20}/>{count>0&&<i>{count}</i>}</button>
      {user?<button className="user-chip" onClick={logout}><UserRound size={17}/><span>{user.name?.split(' ')[0]||'Account'}</span><LogOut size={15}/></button>:<button className="primary small" onClick={()=>setModal('login')}>Login</button>}</div>
    </header>
    <main>
      {page==='home'&&<><section className="hero"><div><p className="eyebrow">GOOD FOOD. GOOD MOOD.</p><h1>Your cravings,<br/><em>delivered.</em></h1><p className="hero-copy">Discover delicious favourites made fresh and delivered right to your door.</p><button className="primary" onClick={()=>document.getElementById('menu')?.scrollIntoView({behavior:'smooth'})}>Explore menu <span>→</span></button><div className="hero-stats"><div><b>4.8★</b><small>Customer rating</small></div><div><b>Fresh</b><small>Made with love</small></div><div><b>Quick</b><small>Easy ordering</small></div></div></div><div className="hero-art"><div className="hero-circle"></div><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900" alt="Delicious burger"/><span className="floating-tag">Made for foodies ✨</span></div></section>
      <section id="menu" className="menu-section"><div className="section-heading"><div><p className="eyebrow">FIND YOUR FAVOURITE</p><h2>Explore our menu</h2></div><span className="muted">{filtered.length} delicious choices</span></div><div className="categories">{categories.map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <div className="food-grid">{filtered.map(p=><article className="food-card" key={p.id}><div className="food-image"><img src={p.image||'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700'} alt={p.name}/>{p.tag&&<span className="tag">{p.tag}</span>}<button className={`heart ${wish.includes(p.id)?'hearted':''}`} onClick={()=>toggleWish(p)}><Heart size={18} fill={wish.includes(p.id)?'currentColor':'none'}/></button></div><div className="food-info"><div className="food-title"><h3>{p.name}</h3><span>★ {p.rating||'4.5'}</span></div><p>{p.description}</p><div className="food-bottom"><b>{money(p.price)}</b><button className="add-btn" onClick={()=>{changeQty(p.id,1);flash('Added to cart')}}><Plus size={16}/> Add</button></div></div></article>)}</div>
      {filtered.length===0&&<div className="empty"><Search size={32}/><h3>No dishes found</h3><p>Try another search or category.</p></div>}</section></>}
      {page==='cart'&&<section className="content-page"><PageTitle eyebrow="YOUR SELECTION" title="Shopping cart" subtitle="Review your delicious picks."/><div className="two-col"><div className="panel">{cartItems.length?cartItems.map(({product:p,qty})=><div className="cart-row" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-detail"><b>{p.name}</b><small>{money(p.price)} each</small><div className="qty"><button onClick={()=>changeQty(p.id,-1)}><Minus size={14}/></button><span>{qty}</span><button onClick={()=>changeQty(p.id,1)}><Plus size={14}/></button></div></div><strong>{money(p.price*qty)}</strong><button className="plain-icon" onClick={()=>setCart(old=>{const n={...old};delete n[p.id];return n})}><Trash2 size={17}/></button></div>):<Empty text="Your cart is waiting for something tasty." action={()=>setPage('home')}/>}</div>{cartItems.length>0&&<aside className="panel summary"><h3>Order summary</h3><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Delivery</span><b className="green">FREE</b></div><hr/><div className="grand"><span>Total</span><b>{money(total)}</b></div><button className="primary full" onClick={()=>user?setPage('checkout'):setModal('login')}>Continue to checkout</button><small className="muted">No online payment required.</small></aside>}</div></section>}
      {page==='checkout'&&<section className="content-page"><PageTitle eyebrow="ALMOST THERE" title="Checkout" subtitle="Where should we deliver your order?"/><form className="panel checkout-form" onSubmit={placeOrder}><label>Delivery address<textarea required value={checkout.address} onChange={e=>setCheckout({...checkout,address:e.target.value})} placeholder="House / street / area / city"/></label><label>Phone number<input required pattern="[0-9]{10}" value={checkout.phone} onChange={e=>setCheckout({...checkout,phone:e.target.value})} placeholder="10-digit mobile number"/></label><label>Payment method<select value={checkout.payment} onChange={e=>setCheckout({...checkout,payment:e.target.value})}><option>Cash on Delivery</option><option>Demo - Pay on pickup</option></select></label><div className="grand"><span>Order total</span><b>{money(total)}</b></div><button disabled={busy||!cartItems.length} className="primary full">{busy?'Placing order...':'Place order'}</button></form></section>}
      {page==='wishlist'&&<section className="content-page"><PageTitle eyebrow="SAVED WITH LOVE" title="Your wishlist" subtitle="All the dishes you love, in one place."/><div className="food-grid">{products.filter(p=>wish.includes(p.id)).map(p=><FoodCard key={p.id} p={p} wish={wish} toggleWish={toggleWish} add={()=>{changeQty(p.id,1);flash('Added to cart')}}/> )}</div>{!products.some(p=>wish.includes(p.id))&&<Empty text="Your wishlist is empty." action={()=>setPage('home')}/>}</section>}
      {page==='orders'&&<section className="content-page"><PageTitle eyebrow="YOUR QUICKBITE ACTIVITY" title="My orders" subtitle="A little history of your good food moments."/><div className="panel">{orders.length?orders.map(o=><div className="order-row" key={o.id}><div className="order-icon"><Package/></div><div className="order-main"><b>Order #{o.id}</b><small>{o.createdAt?new Date(o.createdAt).toLocaleString():'Recently placed'} · {o.paymentMethod}</small><small>{o.items?.length||0} item(s) · {o.status||'PLACED'}</small></div><strong>{money(o.total)}</strong><span className="status">{o.status||'PLACED'}</span></div>):<Empty text="You haven't placed an order yet." action={()=>setPage('home')}/>}</div></section>}
      {page==='admin'&&<section className="content-page"><PageTitle eyebrow="QUICKBITE MANAGEMENT" title="Admin dashboard" subtitle="Manage the food catalogue for this demo app."/><div className="two-col"><form className="panel checkout-form" onSubmit={addAdminProduct}><h3>Add a food item</h3><label>Food name<input required value={adminForm.name} onChange={e=>setAdminForm({...adminForm,name:e.target.value})}/></label><label>Category<select value={adminForm.category} onChange={e=>setAdminForm({...adminForm,category:e.target.value})}>{categories.slice(1).map(c=><option>{c}</option>)}</select></label><label>Description<input required value={adminForm.description} onChange={e=>setAdminForm({...adminForm,description:e.target.value})}/></label><label>Price (₹)<input type="number" min="1" required value={adminForm.price} onChange={e=>setAdminForm({...adminForm,price:e.target.value})}/></label><label>Image URL<input value={adminForm.image} onChange={e=>setAdminForm({...adminForm,image:e.target.value})}/></label><button className="primary full">Add product</button></form><div className="panel"><h3>Current products</h3>{products.map(p=><div className="admin-row" key={p.id}><span>{p.name}<small>{p.category} · {money(p.price)}</small></span><button className="plain-icon" onClick={async()=>{try{await api.deleteProduct(p.id);setProducts(old=>old.filter(x=>x.id!==p.id));flash('Product deleted')}catch{flash('Could not delete product')}}}><Trash2 size={16}/></button></div>)}</div></div></section>}
    </main>
    <footer><a className="brand" onClick={()=>setPage('home')}><span className="brand-icon"><Utensils size={18}/></span>Quick<span>Bite</span></a><p>Good food, happy moments. Made with 💜</p><button onClick={()=>setPage('admin')}><ShieldCheck size={14}/> Admin</button><small>© {new Date().getFullYear()} QuickBite. Portfolio demo project.</small></footer>
    {notice&&<div className="toast">{notice}</div>}
    {modal&&<div className="modal-backdrop" onClick={()=>setModal('')}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal('')}><X/></button><div className="modal-logo"><Utensils/></div><p className="eyebrow">WELCOME TO QUICKBITE</p><h2>{modal==='register'?'Create your account':'Welcome back!'}</h2><p className="muted">Your next favourite meal is just a few clicks away.</p><form onSubmit={submitAuth}>{modal==='register'&&<label>Full name<input required value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})} placeholder="Your name"/></label>}<label>Email address<input type="email" required value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input type="password" minLength="6" required value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})} placeholder="At least 6 characters"/></label><button className="primary full" disabled={busy}>{busy?'Please wait...':modal==='register'?'Create account':'Login'}</button></form><p className="switch-auth">{modal==='register'?'Already have an account?':'New to QuickBite?'} <button onClick={()=>setModal(modal==='register'?'login':'register')}>{modal==='register'?'Login':'Create an account'}</button></p></div></div>}
  </div>
}
function PageTitle({eyebrow,title,subtitle}){return <div className="page-title"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{subtitle}</p></div>}
function Empty({text,action}){return <div className="empty"><ShoppingBag size={34}/><h3>Nothing here yet</h3><p>{text}</p><button className="primary" onClick={action}>Explore food</button></div>}
function FoodCard({p,wish,toggleWish,add}){return <article className="food-card"><div className="food-image"><img src={p.image} alt={p.name}/><button className={`heart ${wish.includes(p.id)?'hearted':''}`} onClick={()=>toggleWish(p)}><Heart size={18}/></button></div><div className="food-info"><div className="food-title"><h3>{p.name}</h3><span>★ {p.rating||'4.5'}</span></div><p>{p.description}</p><div className="food-bottom"><b>{money(p.price)}</b><button className="add-btn" onClick={add}><Plus size={16}/> Add</button></div></div></article>}
