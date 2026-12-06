"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { categories, demoProducts, formatPrice, type Product } from "@/lib/catalog";

type CartLine = { product: Product; quantity: number };
type Delivery = "entrega" | "retirada";
type IconName =
  | "search" | "bag" | "pin" | "arrow" | "plus" | "minus" | "close"
  | "heart" | "truck" | "shield" | "menu" | "paw" | "sparkle"
  | "shirt" | "gift" | "glasses" | "instagram" | "whatsapp";

const MAP_URL = "https://www.google.com/maps/place/Thor+Pet+Shop/@-23.6022927,-46.7387472,17z";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></>,
    bag: <><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    heart: <path d="M20.8 8.7c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z" />,
    truck: <><path d="M3 6h11v11H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7.5" cy="18" r="1.7" /><circle cx="17.5" cy="18" r="1.7" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    paw: <><ellipse cx="6.2" cy="8.2" rx="2" ry="2.8" transform="rotate(-22 6.2 8.2)" /><ellipse cx="11.8" cy="5.9" rx="2" ry="2.8" /><ellipse cx="17.7" cy="8.2" rx="2" ry="2.8" transform="rotate(22 17.7 8.2)" /><path d="M12 11c-2.7 0-6 3.5-6 6.1 0 1.8 1.5 2.8 3.2 2.3.9-.3 1.8-.7 2.8-.7s1.9.4 2.8.7c1.7.5 3.2-.5 3.2-2.3 0-2.6-3.3-6.1-6-6.1Z" /></>,
    sparkle: <><path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" /><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z" /></>,
    shirt: <><path d="m8 4-5 3 2 4 3-1v10h8V10l3 1 2-4-5-3-2 2h-4L8 4Z" /></>,
    gift: <><path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15" /><path d="M12 6H7.8a2.3 2.3 0 1 1 2.3-2.3C10.1 5.3 12 6 12 6Zm0 0h4.2a2.3 2.3 0 1 0-2.3-2.3C13.9 5.3 12 6 12 6Z" /></>,
    glasses: <><path d="M2 12h3m14 0h3M5 12l1.2 5a3 3 0 0 0 5.8-.4l.5-3.2a1.5 1.5 0 0 1 3 0l.5 3.2a3 3 0 0 0 5.8.4l1.2-5" /><path d="M5 12a4 4 0 0 1 7.5-1.8M19 12a4 4 0 0 0-7.5-1.8" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none" /></>,
    whatsapp: <><path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-3.9a8.2 8.2 0 1 1 15-4.4Z" /><path d="M9 8.4c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.3.5.8 1.1 1.4 1.5.7.5 1.3.7 1.7.8.3.1.5 0 .7-.2l.7-.8c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .4-.2 1-.5 1.3-.4.5-1.1.8-1.9.8-.5 0-1.2-.1-2-.4-.9-.4-2-.9-3.1-2-1.3-1.2-2-2.5-2.2-3.5-.2-.8-.1-1.4.2-2Z" /></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a className={footer ? "brand footer-brand" : "brand"} href="#inicio" aria-label="Thor Pet Store - in&#xED;cio">
      <img className="brand-logo" src="/thor-pet-store-logo-clean.png?v=2" width={450} height={285}
        alt="Thor Pet Store" loading={footer ? "lazy" : "eager"} />
    </a>
  );
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  const [favorite, setFavorite] = useState(false);
  return (
    <article className="product-card">
      <div className="product-photo" style={{ background: product.tone }}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button className={"favorite " + (favorite ? "is-favorite" : "")}
          onClick={() => setFavorite((value) => !value)}
          aria-label={favorite ? "Remover " + product.name + " dos favoritos" : "Favoritar " + product.name}
          aria-pressed={favorite}><Icon name="heart" size={18} /></button>
        <button className="quick-add" onClick={() => onAdd(product)}
          aria-label={"Adicionar " + product.name + " \u00e0 sacola"}><Icon name="plus" size={20} /></button>
      </div>
      <p className="product-category">{product.category}</p>
      <div className="product-name-row"><h3>{product.name}</h3></div>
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
  const [stickyHeader, setStickyHeader] = useState(false);
  const mapLat = -23.6022927;
  const mapLng = -46.7387472;
  const mapLatSpan = 0.006;
  const mapLngSpan = 0.012;
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${mapLng - mapLngSpan / 2}%2C${mapLat - mapLatSpan / 2}%2C${mapLng + mapLngSpan / 2}%2C${mapLat + mapLatSpan / 2}&layer=mapnik&marker=${mapLat}%2C${mapLng}`;

  useEffect(() => {
    const saved = window.localStorage.getItem("thor-cart");
    if (saved) {
      try { setCart(JSON.parse(saved) as CartLine[]); }
      catch { window.localStorage.removeItem("thor-cart"); }
    }
    fetch("/api/products")
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data?.source === "neon" && Array.isArray(data.products) && data.products.length) setProducts(data.products);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => { window.localStorage.setItem("thor-cart", JSON.stringify(cart)); }, [cart]);

  useEffect(() => {
    const hero = document.querySelector("#inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setStickyHeader(!entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const categoryMatch = activeCategory === "Todos" || product.category === activeCategory;
    const searchMatch = (product.name + " " + product.category).toLocaleLowerCase("pt-BR")
      .includes(search.toLocaleLowerCase("pt-BR"));
    return categoryMatch && searchMatch;
  }), [products, activeCategory, search]);

  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  function addToCart(product: Product) {
    setCart((current) => {
      const found = current.find((line) => line.product.id === product.id);
      return found
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function adjust(productId: string, delta: number) {
    setCart((current) => current
      .map((line) => line.product.id === productId ? { ...line, quantity: line.quantity + delta } : line)
      .filter((line) => line.quantity > 0));
  }

  function sendOrder() {
    const lines = cart.map(({ product, quantity }) =>
      "- " + quantity + " x " + product.name + " - " + formatPrice(quantity * product.price)).join("\n");
    const contact = delivery === "entrega"
      ? "Entrega para: " + (customer.city || "cidade a informar") + " - CEP " + (customer.cep || "a informar")
      : "Retirada combinada na loja. Localiza\u00e7\u00e3o: " + MAP_URL;
    const message = [
      "Ol\u00e1, Thor Pet Store! Quero pedir:",
      "",
      lines,
      "",
      "Subtotal: " + formatPrice(subtotal),
      contact,
      "Nome: " + (customer.name || "vou informar pelo WhatsApp"),
      "",
      "Pode confirmar disponibilidade, frete e prazo de entrega?"
    ].join("\n");
    window.open("https://wa.me/" + (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511983814912")
      + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  function selectCategory(category: string) {
    setActiveCategory(category);
    setMobileMenu(false);
    document.querySelector("#colecao")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main>
      <div className="announcement">
        <span>Envio para todo o Brasil</span><span className="announcement-dot" aria-hidden="true" />
        <span>Retirada local combinada pelo WhatsApp</span>
        <span className="announcement-right">Thor Pet Store - desde 2017, com carinho em cada detalhe</span>
      </div>

      <header className={"site-header" + (stickyHeader ? " is-sticky" : "")}>
        <button className="mobile-menu-button" onClick={() => setMobileMenu((open) => !open)}
          aria-label={mobileMenu ? "Fechar menu" : "Abrir menu"} aria-expanded={mobileMenu}>
          <Icon name={mobileMenu ? "close" : "menu"} />
        </button>
        <BrandLogo />
        <div className="search-box">
          <Icon name="search" size={19} />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="O que seu pet est&#xE1; procurando?" aria-label="Buscar produtos" />
        </div>
        <div className="header-actions">
          <a className="account-link" href="#sobre">Nossa hist&#xF3;ria</a>
          <button className="cart-button" onClick={() => setCartOpen(true)}
            aria-label={"Abrir sacola com " + count + " itens"}>
            <Icon name="bag" size={21} /><span>Sacola</span><i>{count}</i>
          </button>
        </div>
      </header>

      <nav className="category-nav" aria-label="Categorias de produtos">
        <div className="nav-inner">
          {categories.slice(1).map((category) =>
            <button key={category} className={activeCategory === category ? "selected" : ""}
              onClick={() => selectCategory(category)}>{category}</button>)}
          <a href="#sobre">A hist&#xF3;ria do Thor</a>
          <button className="nav-offers" onClick={() => selectCategory("Todos")}>
            Ver toda a cole&#xE7;&#xE3;o <Icon name="arrow" size={15} />
          </button>
        </div>
      </nav>

      {mobileMenu && <div className="mobile-drawer-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setMobileMenu(false); }}>
        <aside className="mobile-drawer" aria-label="Menu principal" aria-modal="true" role="dialog">
          <div className="mobile-drawer-head">
            <div><p className="eyebrow">THOR PET STORE</p><h2>Encontre o estilo do seu pet.</h2></div>
            <button className="close-button" onClick={() => setMobileMenu(false)} aria-label="Fechar menu"><Icon name="close" /></button>
          </div>
          <nav className="mobile-drawer-links" aria-label="Navegação principal">
            <p className="eyebrow">COMPRE POR CATEGORIA</p>
            {categories.slice(1).map((category) =>
              <button key={category} onClick={() => selectCategory(category)}>{category}<Icon name="arrow" size={17} /></button>)}
            <a href="#sobre" onClick={() => setMobileMenu(false)}>A história do Thor<Icon name="arrow" size={17} /></a>
            <button className="mobile-drawer-all" onClick={() => selectCategory("Todos")}>Ver toda a coleção<Icon name="arrow" size={17} /></button>
          </nav>
          <a className="mobile-drawer-whatsapp" href="https://wa.me/5511983814912" target="_blank" rel="noreferrer">
            <Icon name="whatsapp" size={19} /> Fale com a nossa equipe
          </a>
        </aside>
      </div>}

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-spark"><Icon name="paw" size={15} /></span> MODA PET COM UM TOQUE DE PERSONALIDADE</div>
          <h1>Seu pet veste<br />o pr&#xF3;prio <em>estilo.</em></h1>
          <p>Roupas, fantasias, peitorais e acess&#xF3;rios para deixar cada passeio mais confort&#xE1;vel e cheio de personalidade.</p>
          <a href="#colecao" className="primary-button">Explorar produtos <Icon name="arrow" size={18} /></a>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true"><i><Icon name="paw" size={15} /></i><i><Icon name="paw" size={15} /></i><i><Icon name="paw" size={15} /></i></span>
            <span>Um jeitinho s&#xF3; dele.<br /><b>Um carinho todo seu.</b></span>
          </div>
          <span className="hero-flower flower-one" aria-hidden="true"><Icon name="sparkle" size={24} /></span>
          <span className="hero-flower flower-two" aria-hidden="true"><Icon name="paw" size={18} /></span>
        </div>
        <div className="hero-art">
          <div className="hero-backdrop" />
          <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1300&q=88"
            alt="Cachorro pronto para passear" fetchPriority="high" />
          <div className="hero-sticker"><span>THOR PET</span><strong>ESTILO<br />DE PET</strong><i><Icon name="sparkle" size={15} /></i></div>
          <div className="hero-product-chip">
            <span className="chip-icon"><Icon name="shirt" size={18} /></span>
            <span><small>PARA CADA AVENTURA</small><b>Conforto com personalidade</b></span>
            <Icon name="arrow" size={17} />
          </div>
          <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
        </div>
      </section>

      <section className="benefit-strip" aria-label="Vantagens da Thor Pet Store">
        <div><span className="benefit-icon"><Icon name="truck" size={20} /></span><span><b>Enviamos para o Brasil</b><small>Seu pedido vai at&#xE9; voc&#xEA;</small></span></div>
        <a href={MAP_URL} target="_blank" rel="noreferrer">
          <span className="benefit-icon"><Icon name="pin" size={20} /></span><span><b>Retirada local</b><small>Veja como chegar</small></span><Icon name="arrow" size={17} />
        </a>
        <a href="https://wa.me/5511983814912" target="_blank" rel="noreferrer">
          <span className="benefit-icon"><Icon name="whatsapp" size={20} /></span><span><b>Atendimento pr&#xF3;ximo</b><small>Fale com a equipe</small></span>
        </a>
        <a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer">
          <span className="benefit-icon"><Icon name="instagram" size={20} /></span><span><b>Acompanhe a loja</b><small>@thorpetshop</small></span><Icon name="arrow" size={17} />
        </a>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <div><p className="eyebrow">PARA CADA JEITO DE SER</p><h2>Um look para cada <em>aventura.</em></h2></div>
          <button onClick={() => selectCategory("Todos")}>Ver cole&#xE7;&#xE3;o <Icon name="arrow" size={17} /></button>
        </div>
        <div className="category-cards">
          <button className="category-card category-clothes" onClick={() => selectCategory("Roupas")}>
            <span className="category-num"><Icon name="shirt" size={14} /> PARA VESTIR</span>
            <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=650&q=80" alt="Cachorro para a cole&#xE7;&#xE3;o de roupas" loading="lazy" />
            <span className="category-label"><b>Roupinhas</b><i><Icon name="arrow" size={18} /></i></span>
          </button>
          <button className="category-card category-play" onClick={() => selectCategory("Fantasias")}>
            <span className="category-num"><Icon name="gift" size={14} /> PARA BRINCAR</span>
            <img src="https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=650&q=80" alt="Cachorro em clima de brincadeira" loading="lazy" />
            <span className="category-label"><b>Fantasias</b><i><Icon name="arrow" size={18} /></i></span>
          </button>
          <button className="category-card category-walk" onClick={() => selectCategory("Peitorais")}>
            <span className="category-num"><Icon name="paw" size={14} /> PARA PASSEAR</span>
            <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=650&q=80" alt="Amigos de quatro patas no passeio" loading="lazy" />
            <span className="category-label"><b>Peitorais e guias</b><i><Icon name="arrow" size={18} /></i></span>
          </button>
          <button className="category-card category-cats" onClick={() => selectCategory("\u00d3culos pet")}>
            <span className="category-num"><Icon name="glasses" size={14} /> DETALHES QUE ENCANTAM</span>
            <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=650&q=80" alt="Gato curioso para a cole&#xE7;&#xE3;o de acess&#xF3;rios" loading="lazy" />
            <span className="category-label"><b>&#xD3;culos pet</b><i><Icon name="arrow" size={18} /></i></span>
          </button>
        </div>
      </section>

      <section className="products-section" id="colecao">
        <div className="section-heading product-heading">
          <div><p className="eyebrow">ESCOLHAS DA THOR PET STORE</p>
            <h2>{activeCategory === "Todos" ? <>Pe&#xE7;as para chamar de <em>favoritas.</em></> : <>{activeCategory} para <em>aproveitar.</em></>}</h2>
          </div>
          <button onClick={() => setActiveCategory("Todos")}>Ver todos os produtos <Icon name="arrow" size={17} /></button>
        </div>
        <div className="filter-row">
          <div className="filter-chips">{categories.slice(0, 5).map((category) =>
            <button key={category} onClick={() => setActiveCategory(category)}
              className={activeCategory === category ? "active" : ""}>{category}</button>)}</div>
          <span aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? "produto" : "produtos"}</span>
        </div>
        {visibleProducts.length
          ? <div className="product-grid">{visibleProducts.slice(0, 8).map((product) =>
            <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div>
          : <div className="empty-state"><span><Icon name="paw" size={27} /></span>
            <h3>Em breve, mais novidades.</h3>
            <p>Converse com a equipe pelo WhatsApp para saber o que est&#xE1; dispon&#xED;vel.</p>
            <button className="text-link" onClick={() => setActiveCategory("Todos")}>Ver todos os produtos <Icon name="arrow" size={16} /></button>
          </div>}
        <div className="catalog-note">Fotos ilustrativas. Confirme cores, tamanhos, valores e disponibilidade com a loja.</div>
      </section>

      <section className="story-section" id="sobre">
        <div className="story-image">
          <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1100&q=86"
            alt="C&#xE3;es aproveitando um passeio juntos" loading="lazy" />
          <span className="story-stamp">DESDE<br /><b>2017</b><br />COM CARINHO</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">TUDO COME&#xC7;OU COM O THOR</p>
          <h2>Um pet mudou<br />o nosso <em>olhar.</em></h2>
          <p>O Thor chegou em 2016 e apresentou &#xE0; fam&#xED;lia um mundo novo. No ano seguinte nasceu a Thor Pet Store, com uma miss&#xE3;o simples: reunir produtos de qualidade para c&#xE3;es e gatos e celebrar o estilo &#xFA;nico de cada um.</p>
          <a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer" className="story-link">
            Conhe&#xE7;a a nossa hist&#xE7;ria <Icon name="arrow" size={17} />
          </a>
          <span className="story-doodle" aria-hidden="true"><Icon name="paw" size={35} /></span>
        </div>
      </section>

      <section className="local-banner">
        <div className="local-copy">
          <span className="local-pin"><Icon name="pin" size={19} /></span>
          <div>
            <p className="eyebrow">A THOR PET STORE TAMB&#xC9;M EST&#xC1; POR PERTO</p>
            <h2>Prefere retirar? <em>Combinamos com voc&#xEA;.</em></h2>
            <p>Consulte a equipe pelo WhatsApp para combinar a retirada e receber a localiza&#xE7;&#xE3;o da loja.</p>
            <a className="light-button" href={MAP_URL} target="_blank" rel="noreferrer">Tra&#xE7;ar rota <Icon name="arrow" size={17} /></a>
          </div>
        </div>
        <div className="local-art" aria-label="Mapa interativo da regiao da Thor Pet Store">
          <iframe className="local-map-frame" src={mapEmbedUrl} title="Mapa interativo da loja Thor Pet Store" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="map-live-badge"><span /> Mapa interativo</div>
          <div className="map-attribution"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">Mapa: � OpenStreetMap contributors</a></div>
          <a className="map-open-link" href={MAP_URL} target="_blank" rel="noreferrer" aria-label="Abrir rota no Google Maps">
            <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>

      <section className="newsletter">
        <span className="newsletter-spark" aria-hidden="true"><Icon name="sparkle" size={24} /></span>
        <p className="eyebrow">SIGA @THORPETSHOP</p>
        <h2>Novidades e ideias para <em>curtir juntos.</em></h2>
        <p>Acompanhe os lan&#xE7;amentos, conhe&#xE7;a os produtos e compartilhe momentos com a gente.</p>
        <a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer" className="primary-button">
          <Icon name="instagram" size={18} /> Acompanhar no Instagram
        </a>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <BrandLogo footer />
          <p>Estilo para eles.<br />Carinho em cada escolha.</p>
          <div className="footer-social">
            <a href="https://www.instagram.com/thorpetshop/" target="_blank" rel="noreferrer"><Icon name="instagram" size={16} /> Instagram</a>
            <a href="https://wa.me/5511983814912" target="_blank" rel="noreferrer"><Icon name="whatsapp" size={16} /> WhatsApp</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&#xA9; {new Date().getFullYear()} Thor Pet Store</span>
          <span>Feito com carinho para quem ama pet.</span>
          <a href={MAP_URL} target="_blank" rel="noreferrer">Ver localiza&#xE7;&#xE3;o <Icon name="pin" size={14} /></a>
        </div>
      </footer>

      {cartOpen && <div className="drawer-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" aria-label="Sua sacola" aria-modal="true" role="dialog">
          <div className="drawer-head"><div><p className="eyebrow">SUAS ESCOLHAS</p><h2>Sua sacola <span>({count})</span></h2></div>
            <button className="close-button" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><Icon name="close" /></button>
          </div>
          {cart.length === 0
            ? <div className="cart-empty"><div className="empty-bag"><Icon name="bag" size={30} /></div>
              <h3>Sua sacola est&#xE1; vazia.</h3><p>Explore as pe&#xE7;as e encontre algo especial para o seu pet.</p>
              <button className="primary-button" onClick={() => setCartOpen(false)}>Continuar comprando <Icon name="arrow" size={17} /></button>
            </div>
            : <>
              <div className="cart-lines">{cart.map(({ product, quantity }) =>
                <div className="cart-line" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="cart-line-info"><b>{product.name}</b><small>{formatPrice(product.price)}</small>
                    <div className="quantity-stepper">
                      <button onClick={() => adjust(product.id, -1)} aria-label={"Diminuir quantidade de " + product.name}><Icon name="minus" size={14} /></button>
                      <span>{quantity}</span>
                      <button onClick={() => adjust(product.id, 1)} aria-label={"Aumentar quantidade de " + product.name}><Icon name="plus" size={14} /></button>
                    </div>
                  </div>
                  <strong>{formatPrice(product.price * quantity)}</strong>
                </div>)}
              </div>
              <div className="checkout-form">
                <p className="eyebrow">COMO PREFERE RECEBER?</p>
                <div className="delivery-options">
                  <button className={delivery === "entrega" ? "chosen" : ""} onClick={() => setDelivery("entrega")}><Icon name="truck" size={18} /><span>Receber em casa</span></button>
                  <button className={delivery === "retirada" ? "chosen" : ""} onClick={() => setDelivery("retirada")}><Icon name="pin" size={18} /><span>Retirar na loja</span></button>
                </div>
                <label className="pickup-name">Seu nome
                  <input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="Como podemos chamar voc&#xEA;?" autoComplete="name" />
                </label>
                {delivery === "entrega"
                  ? <div className="address-fields">
                    <label>Cidade<input value={customer.city} onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                      placeholder="Sua cidade" autoComplete="address-level2" /></label>
                    <label>CEP<input value={customer.cep} onChange={(e) => setCustomer({ ...customer, cep: e.target.value })}
                      placeholder="00000-000" inputMode="numeric" autoComplete="postal-code" /></label>
                  </div>
                  : <a className="pickup-map-link" href={MAP_URL} target="_blank" rel="noreferrer"><Icon name="pin" size={15} /> Consultar localiza&#xE7;&#xE3;o da loja</a>}
              </div>
              <div className="cart-summary">
                <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                <small>Frete, prazo e disponibilidade ser&#xE3;o confirmados pelo WhatsApp.</small>
                <button className="whatsapp-button" onClick={sendOrder}><Icon name="whatsapp" size={19} /> Finalizar pelo WhatsApp</button>
                <button className="continue-link" onClick={() => setCartOpen(false)}>Continuar comprando</button>
              </div>
            </>}
        </aside>
      </div>}
    </main>
  );
}


