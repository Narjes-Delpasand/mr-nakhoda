const slides=[
 {image:'assets/hero-chocolate.jpg',title:'طعم‌های خاص، انتخابی متفاوت',text:'مجموعه‌ای از خوراکی‌ها و محصولات منتخب برای لحظه‌های خوشمزه‌تر.'},
 {image:'assets/hero-coffee.jpg',title:'لحظه‌هایی به‌یادماندنی با ناخدا',text:'از قهوه و نوشیدنی تا شیرینی‌های محبوب؛ انتخابی برای هر سلیقه.'},
 {image:'assets/hero-gifts.jpg',title:'هدیه‌ای از دنیای طعم‌ها',text:'محصولات خوش‌طعم و چشم‌نواز برای خودت و عزیزانت.'},
 {image:'assets/hero-sweets.jpg',title:'یک انتخاب شیرین، یک حس خوب',text:'در میان طعم‌های متنوع بگرد و محصول دلخواهت را پیدا کن.'}
];
let slideIndex=0, slideTimer;
const heroImage=document.getElementById('heroImage');
function showSlide(index){slideIndex=(index+slides.length)%slides.length;const s=slides[slideIndex];heroImage.style.opacity='.25';setTimeout(()=>{heroImage.style.backgroundImage=`url('${s.image}')`;document.getElementById('heroTitle').textContent=s.title;document.getElementById('heroText').textContent=s.text;heroImage.style.opacity='1';},180);document.querySelectorAll('#slideDots button').forEach((b,i)=>b.classList.toggle('active',i===slideIndex));document.getElementById('slideCounter').textContent=`۰${slideIndex+1} / ۰۴`;}
function startSlider(){clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(slideIndex+1),10000)}
const dots=document.getElementById('slideDots');slides.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',`نمایش تصویر ${i+1}`);b.addEventListener('click',()=>{showSlide(i);startSlider()});dots.appendChild(b)});document.getElementById('prevSlide').onclick=()=>{showSlide(slideIndex-1);startSlider()};document.getElementById('nextSlide').onclick=()=>{showSlide(slideIndex+1);startSlider()};showSlide(0);startSlider();
const products=[
 {id:1,name:'شکلات تلخ منتخب',category:'شکلات و شیرینی',emoji:'🍫',price:'قیمت پس از تأیید موجودی',tag:'پیشنهاد ناخدا'},
 {id:2,name:'بیسکویت کره‌ای',category:'بیسکویت و اسنک',emoji:'🍪',price:'قیمت پس از تأیید موجودی',tag:'محبوب'},
 {id:3,name:'قهوه فوری و آسیاب‌شده',category:'قهوه و نوشیدنی',emoji:'☕',price:'قیمت پس از تأیید موجودی',tag:'ویژه'},
 {id:4,name:'نوشیدنی منتخب',category:'قهوه و نوشیدنی',emoji:'🥤',price:'قیمت پس از تأیید موجودی',tag:'جدید'},
 {id:5,name:'شکلات و ترافل',category:'شکلات و شیرینی',emoji:'🍬',price:'قیمت پس از تأیید موجودی',tag:'پیشنهاد ناخدا'},
 {id:6,name:'اسنک و میان‌وعده',category:'بیسکویت و اسنک',emoji:'🥨',price:'قیمت پس از تأیید موجودی',tag:'متنوع'},
 {id:7,name:'صبحانه و خوراکی',category:'مواد غذایی',emoji:'🍯',price:'قیمت پس از تأیید موجودی',tag:'منتخب'},
 {id:8,name:'محصولات غذایی خارجی',category:'مواد غذایی',emoji:'🫙',price:'قیمت پس از تأیید موجودی',tag:'منتخب'}
];
let activeFilter='همه',query='',cart=JSON.parse(localStorage.getItem('mrNakhodaCart')||'[]');
const grid=document.getElementById('productGrid');
function renderProducts(){const list=products.filter(p=>(activeFilter==='همه'||p.category===activeFilter)&&(p.name+' '+p.category).includes(query));grid.innerHTML='';list.forEach(p=>{const el=document.createElement('article');el.className='product-card';el.innerHTML=`<div class="product-visual"><span class="product-tag">${p.tag}</span>${p.emoji}</div><div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><div class="product-bottom"><span class="price">${p.price}</span><button class="add-btn" data-add="${p.id}">افزودن</button></div></div>`;grid.appendChild(el)});document.getElementById('emptyState').hidden=list.length>0;grid.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addToCart(Number(b.dataset.add)))}
function persistCart(){localStorage.setItem('mrNakhodaCart',JSON.stringify(cart));document.getElementById('cartCount').textContent=String(cart.reduce((n,x)=>n+x.qty,0)).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});persistCart();toast('محصول به سبد خرید اضافه شد.')}
function renderCart(){const box=document.getElementById('cartItems');box.innerHTML='';if(!cart.length)box.innerHTML='<p>سبد خرید هنوز خالی است.</p>';cart.forEach(x=>{const p=products.find(z=>z.id===x.id);const row=document.createElement('div');row.className='cart-line';row.innerHTML=`<span>${p.emoji} ${p.name} × ${x.qty}</span><button class="remove-item" data-remove="${x.id}">حذف</button>`;box.appendChild(row)});box.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart=cart.filter(x=>x.id!==Number(b.dataset.remove));persistCart();renderCart()});document.getElementById('cartTotal').textContent=cart.length?'مبلغ و هزینه ارسال پس از نهایی‌شدن قیمت‌ها مشخص می‌شود.':'';}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
document.getElementById('cartBtn').onclick=()=>{renderCart();document.getElementById('cartDialog').showModal()};document.getElementById('accountBtn').onclick=()=>document.getElementById('accountDialog').showModal();
document.getElementById('searchForm').addEventListener('submit',e=>{e.preventDefault();query=document.getElementById('searchInput').value.trim();renderProducts();document.getElementById('products').scrollIntoView()});document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{activeFilter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderProducts()});document.querySelectorAll('.category').forEach(b=>b.onclick=()=>{activeFilter=b.dataset.category;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));renderProducts();document.getElementById('products').scrollIntoView()});
document.getElementById('trackingForm').onsubmit=e=>{e.preventDefault();const code=document.getElementById('trackingCode').value.trim();document.getElementById('trackingResult').textContent=code?'این نسخه آزمایشی به سامانه سفارش‌ها متصل نیست؛ پس از راه‌اندازی سرور، کد پیگیری فعال می‌شود.':'لطفاً کد پیگیری را وارد کن.'};
renderProducts();persistCart();
