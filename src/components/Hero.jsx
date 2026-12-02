export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <p className="pill">Winter Sale · Up to 40% off</p>
        <h1 id="hero-title">Find things you’ll <em>love</em> living with.</h1>
        <p className="hero__lead">Thoughtfully chosen electronics, fashion, home and beauty essentials — delivered to your door.</p>
        <div className="hero__cta">
          <a className="btn btn--light" href="#products">Shop the collection</a>
          <a className="btn btn--outline" href="#categories">Browse categories</a>
        </div>
      </div>
    </section>
  );
}
