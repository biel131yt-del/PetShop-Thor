"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, demoProducts, formatPrice, type Product } from "@/lib/catalog";

type CartLine = { product: Product; quantity: number };
type Delivery = "entrega" | "retirada";

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></>,
    bag: <><path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    heart: <path d="M20.8 8.7c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z"/>,
    truck: <><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="1.7"/><circle cx="17.5" cy="18" r="1.7"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  const [favorite, setFavorite] = useState(false);
  return (
    <article className="product-card">
      <div className="product-photo" style={{ background: product.tone }}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button className={`favorite ${favorite ? "is-favorite" : ""}`} style={favorite ? { color: "#e36851" } : undefined} onClick={() => setFavorite((value) => !value)} aria-label={favorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`} aria-pressed={favorite}><Icon name="heart" size={18} /></button>
        <button className="quick-add" onClick={() => onAdd(product)} aria-label={`Adicionar ${product.name} � sacola`}><Icon name="plus" size={20} /></button>
      </div>
      <p className="product-category">{product.category}</p>
      <div className="product-name-row"><h3>{product.name}</h3><span className="rating">? 4,9</span></div>
      <div className="price-row">
        <strong>{formatPrice(product.price)}</strong>
        {product.compareAt && <del>{formatPrice(product.compareAt)}</del>}
      </div>
    </article>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[]>(demoProducts);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [delivery, setDelivery] = useState<Delivery>("entrega");
  const [customer, setCustomer] = useState({ name: "", city: "", cep: "" });
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("thor-cart");
    if (saved) {
      try { setCart(JSON.parse(saved) as CartLine[]); } catch { window.localStorage.removeItem("thor-cart"); }
    }
    fetch("/api/products").then((res) => res.ok ? res.json() : null).then((data) => {
      if (data?.source === "neon" && Array.isArray(data.products) && data.products.length) setProducts(data.products);
    }).catch(() => undefined);
  }, []);

  useEffect(() => { window.localStorage.setItem("thor-cart", JSON.stringify(cart)); }, [cart]);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const categoryMatch = activeCategory === "Todos" || product.category === activeCategory;
    const searchMatch = `${product.name} ${product.category}`.toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR"));
    return categoryMatch && searchMatch;
  }), [products, activeCategory, search]);
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  function addToCart(product: Product) {
    setCart((current) => {
      const found = current.find((line) => line.product.id === product.id);
      return found ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line) : [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function adjust(productId: string, delta: number) {
    setCart((current) => current.map((line) => line.product.id === productId ? { ...line, quantity: line.quantity + delta } : line).filter((line) => line.quantity > 0));
  }

  function sendOrder() {
    const lines = cart.map(({ product, quantity }) => ` ${quantity}x ${product.name} - ${formatPrice(quantity * product.price)}`).join("\n");
    const contact = delivery === "entrega"
      ? `Entrega: ${customer.city || "cidade n�o informada"} / CEP ${customer.cep || "n�o informado"}`
      : "Retirada local na loja";
    const message = `Ol�, Thor Pet Store! Quero fazer um pedido:\n\n${lines}\n\nSubtotal: ${formatPrice(subtotal)}\n${contact}\nCliente: ${customer.name || "vou informar pelo WhatsApp"}\n\nPode confirmar disponibilidade, frete e prazo?`;
    window.open(`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511983814912"}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <div className="announcement"><span>Frete para todo o Brasil</span><span className="announcement-dot">?</span><span>Retire localmente</span><span className="announcement-right">Um carinho a mais para quem ama voc� de volta <span aria-hidden>?</span></span></div>
      <header className="site-header">
        <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Abrir menu"><Icon name="menu" /></button>
        <a className="brand" href="#inicio" aria-label="Thor Pet Store, in�cio"><span className="brand-mark">T<span>?</span></span><span className="brand-copy"><b>THOR</b><small>PET STORE</small></span></a>
        <div className="search-box"><Icon name="search" size={19} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="O que seu pet est� procurando?" aria-label="Buscar produtos" /><kbd>? K</kbd></div>
        <div className="header-actions"><a className="account-link" href="#sobre">Nossa hist�ria</a><button className="cart-button" onClick={() => setCartOpen(true)} aria-label={`Abrir sacola com ${count} itens`}><Icon name="bag" size={21} /><span>Sacola</span><i>{count}</i></button></div>
      </header>
      <nav className={`category-nav ${mobileMenu ? "is-open" : ""}`} aria-label="Categorias de produtos">
        <div className="nav-inner">{categories.slice(1).map((category) => <button key={category} className={activeCategory === category ? "selected" : ""} onClick={() => { setActiveCategory(activeCategory === category ? "Todos" : category); setMobileMenu(false); document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" }); }}>{category}</button>)}<a href="#sobre">A hist�ria do Thor</a><button className="nav-offers" onClick={() => { setActiveCategory("Todos"); setMobileMenu(false); document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" }); }}>Ofertas <span>?</span></button></div>
      </nav>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-spark">?</span> ESTILO PET, COM AMOR DE VERDADE</div>
          <h1>Mais personalidade<br />em cada <em>patinha.</em></h1>
          <p>Roupinhas e acess�rios escolhidos para deixar os passeios mais confort�veis, divertidos e cheios de estilo.</p>
          <a href="#colecao" className="primary-button">Descobrir a cole��o <Icon name="arrow" size={18} /></a>
          <div className="hero-note"><span className="avatar-stack"><i>??</i><i>??</i><i>??</i></span><span>Feito para eles.<br /><b>Escolhido por voc�.</b></span></div>
          <span className="hero-flower flower-one">?</span><span className="hero-flower flower-two">?</span>
        </div>
        <div className="hero-art">
          <div className="hero-backdrop"></div>
          <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1300&q=88" alt="Cachorro feliz pronto para passear" fetchPriority="high" />
          <div className="hero-sticker"><span>THOR'S</span><strong>GOOD<br />DOG</strong><i>?</i></div>
          <div className="hero-product-chip"><span className="chip-icon">?</span><span><small>PARA TODAS AS AVENTURAS</small><b>Conforto que acompanha</b></span><Icon name="arrow" size={17} /></div>
          <div className="hero-orbit orbit-a"></div><div className="hero-orbit orbit-b"></div>
        </div>
      </section>

      <section className="benefit-strip" aria-label="Vantagens Thor Pet Store">
        <div><span className="benefit-icon"><Icon name="truck" size={20} /></span><span><b>Vai para todo o Brasil</b><small>Entrega para sua casa</small></span></div>
        <div><span className="benefit-icon"><Icon name="pin" size={20} /></span><span><b>Retirada local</b><small>Combine direto pelo WhatsApp</small></span></div>
        <div><span className="benefit-icon"><Icon name="shield" size={20} /></span><span><b>Compra com cuidado</b><small>Atendimento de verdade</small></span></div>
        <a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer"><span className="instagram-glyph">?</span><span><b>Vem ver no Instagram</b><small>@thorpetshop</small></span><Icon name="arrow" size={17} /></a>
      </section>

      <section className="category-section">
        <div className="section-heading"><div><p className="eyebrow">UM MUNDO DE JEITOS DE SER</p><h2>Escolha por <em>estilo.</em></h2></div><button onClick={() => { setActiveCategory("Todos"); document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" }); }}>Ver tudo <Icon name="arrow" size={17} /></button></div>
        <div className="category-cards">
          <button className="category-card category-clothes" onClick={() => { setActiveCategory("Roupas"); document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" }); }}><span className="category-num">01 / PARA VESTIR</span><img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=650&q=80" alt="Cachorro para a cole��o de roupas" loading="lazy"/><span className="category-label"><b>Roupinhas</b><i><Icon name="arrow" size={18} /></i></span></button>
          <button className="category-card category-play" onClick={() => { setActiveCategory("Fantasias"); document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" }); }}><span className="category-num">02 / PARA BRINCAR</span><img src="https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=650&q=80" alt="Cachorro em clima de brincadeira" loading="lazy"/><span className="category-label"><b>Fantasias</b><i><Icon name="arrow" size={18} /></i></span></button>
          <button className="category-card category-walk" onClick={() => { setActiveCategory("Peitorais"); document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" }); }}><span className="category-num">03 / PARA PASSEAR</span><img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=650&q=80" alt="Amigos de quatro patas no passeio" loading="lazy"/><span className="category-label"><b>Peitorais & guias</b><i><Icon name="arrow" size={18} /></i></span></button>
          <button className="category-card category-cats" onClick={() => { setActiveCategory("�culos pet"); document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" }); }}><span className="category-num">04 / DETALHES QUE ENCANTAM</span><img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=650&q=80" alt="Gato curioso para acess�rios" loading="lazy"/><span className="category-label"><b>Acess�rios</b><i><Icon name="arrow" size={18} /></i></span></button>
        </div>
      </section>

      <section className="products-section" id="colecao">
        <div className="section-heading product-heading"><div><p className="eyebrow">ESCOLHIDOS A PATAS</p><h2>{activeCategory === "Todos" ? <>Favoritos do <em>Thor.</em></> : <>{activeCategory} para <em>amar.</em></>}</h2></div><button onClick={() => setActiveCategory("Todos")}>Explorar a loja <Icon name="arrow" size={17} /></button></div>
        <div className="filter-row"><div className="filter-chips">{categories.slice(0, 5).map((category) => <button key={category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? "active" : ""}>{category}</button>)}</div><span>{visibleProducts.length} produtos</span></div>
        {visibleProducts.length ? <div className="product-grid">{visibleProducts.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div> : <div className="empty-state"><span>?</span><h3>Essa sele��o vem a�.</h3><p>Chame a gente pelo WhatsApp para ver as op��es dispon�veis.</p><button className="text-link" onClick={() => setActiveCategory("Todos")}>Ver todos os produtos <Icon name="arrow" size={16} /></button></div>}
        <div className="catalog-note">Esta pr�via usa fotos ilustrativas. Nomes, valores e disponibilidade precisam ser confirmados com a loja antes da publica��o.</div>
      </section>

      <section className="story-section" id="sobre">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1100&q=86" alt="C�es aproveitando um passeio juntos" loading="lazy"/><span className="story-stamp">DESDE<br /><b>2017</b><br />COM AMOR</span></div>
        <div className="story-copy"><p className="eyebrow">UM AMIGO DEU IN�CIO A TUDO</p><h2>O Thor chegou.<br />E a gente <em>se apaixonou.</em></h2><p>Em 2016, chegou o Thor. Com ele, descobrimos um universo cheio de amor, personalidade e jeitinhos �nicos. No ano seguinte nasceu a Thor Pet Store: uma loja feita para encontrar produtos especiais para quem j� faz parte da fam�lia.</p><a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer" className="story-link">Conhe�a a gente no Instagram <Icon name="arrow" size={17} /></a><span className="story-doodle">?</span></div>
      </section>

      <section className="local-banner"><div className="local-copy"><span className="local-pin"><Icon name="pin" size={19} /></span><div><p className="eyebrow">PERTO DE VOC�, TAMB�M</p><h2>Na regi�o? <em>Passe para retirar.</em></h2><p>Prefere buscar seu pedido? Combine o melhor hor�rio pelo WhatsApp. A gente ajuda com o caminho e os detalhes.</p><a className="light-button" href="https://www.google.com/maps/place/Thor+Pet+Shop/@-23.6022927,-46.7387472,17z" target="_blank" rel="noreferrer">Abrir localiza��o <Icon name="arrow" size={17} /></a></div></div><div className="local-art"><span className="local-spark">?</span><div className="local-map-dots"></div><div className="local-map-pin"><Icon name="pin" size={30} /></div><span className="local-paw">??</span></div></section>

      <section className="newsletter"><span className="newsletter-spark">?</span><p className="eyebrow">NOVIDADES NO SEU FEED</p><h2>Um pouquinho mais de <em>Thor.</em></h2><p>Acompanhe lan�amentos, ideias de passeio e as novidades da loja.</p><a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer" className="primary-button">Seguir @thorpetshop <Icon name="arrow" size={18} /></a></section>

      <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">T<span>?</span></span><span className="brand-copy"><b>THOR</b><small>PET STORE</small></span></a><p>Um estilo todo deles.<br />Um amor que � todinho seu.</p><div className="footer-social"><a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer">Instagram ?</a><a href="https://wa.me/5511983814912" target="_blank" rel="noreferrer">WhatsApp ?</a></div></div><div className="footer-bottom"><span>� {new Date().getFullYear()} Thor Pet Store</span><span>Feito com carinho para quem ama pet.</span><a href="https://www.google.com/maps/place/Thor+Pet+Shop/@-23.6022927,-46.7387472,17z" target="_blank" rel="noreferrer">Ver localiza��o ?</a></div></footer>

      {cartOpen && <div className="drawer-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}><aside className="cart-drawer" aria-label="Sua sacola" aria-modal="true" role="dialog"><div className="drawer-head"><div><p className="eyebrow">SEU CANTINHO DE ESCOLHAS</p><h2>Sua sacola <span>({count})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><Icon name="close" /></button></div>
        {cart.length === 0 ? <div className="cart-empty"><div className="empty-bag"><Icon name="bag" size={30} /></div><h3>Est� meio vazia por aqui.</h3><p>Tem tanta coisa bonita esperando pelo seu pet.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Continuar explorando <Icon name="arrow" size={17} /></button></div> : <><div className="cart-lines">{cart.map(({ product, quantity }) => <div className="cart-line" key={product.id}><img src={product.image} alt=""/><div className="cart-line-info"><b>{product.name}</b><small>{formatPrice(product.price)}</small><div className="quantity-stepper"><button onClick={() => adjust(product.id, -1)} aria-label="Diminuir quantidade"><Icon name="minus" size={14} /></button><span>{quantity}</span><button onClick={() => adjust(product.id, 1)} aria-label="Aumentar quantidade"><Icon name="plus" size={14} /></button></div></div><strong>{formatPrice(product.price * quantity)}</strong></div>)}</div><div className="checkout-form"><p className="eyebrow">COMO VOC� QUER RECEBER?</p><div className="delivery-options"><button className={delivery === "entrega" ? "chosen" : ""} onClick={() => setDelivery("entrega")}><Icon name="truck" size={18} /><span>Receber em casa</span></button><button className={delivery === "retirada" ? "chosen" : ""} onClick={() => setDelivery("retirada")}><Icon name="pin" size={18} /><span>Retirar localmente</span></button></div>{delivery === "entrega" && <div className="address-fields"><label>Seu nome<input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="Como podemos te chamar?" /></label><div className="field-pair"><label>Cidade<input value={customer.city} onChange={(e) => setCustomer({ ...customer, city: e.target.value })} placeholder="Sua cidade" /></label><label>CEP<input value={customer.cep} onChange={(e) => setCustomer({ ...customer, cep: e.target.value })} placeholder="00000-000" inputMode="numeric" /></label></div></div>}{delivery === "retirada" && <label className="pickup-name">Seu nome<input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="Como podemos te chamar?" /></label>}</div><div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><small>Frete e disponibilidade ser�o confirmados no WhatsApp.</small><button className="whatsapp-button" onClick={sendOrder}>Finalizar pelo WhatsApp <Icon name="arrow" size={18} /></button><button className="continue-link" onClick={() => setCartOpen(false)}>Continuar comprando</button></div></>}
      </aside></div>}
    </main>
  );
}

