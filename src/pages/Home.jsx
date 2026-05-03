import communityImg from "../assets/communityImg.png";
import hero1Img from "../assets/Hero-Img1.png";
import hero2Img from "../assets/Hero-Img2.png";
import ferhatImg from "../assets/Ferhat Deniz-Img.png";
import sebastianImg from "../assets/Sebastian-Img.png";
import javierImg from "../assets/Javier Miranda-Img.png";
import erickImg from "../assets/Erick Butler-Img.png";
import bitcoinImg from "../assets/BitcoinArtWork.png";
import sebastianGoldenImg from "../assets/Sebastian Golden Flower.png";
import ferhatGoldenImg from "../assets/Ferhat Deniz Golden Flower.png";
import javierGoldenImg from "../assets/Javier Miranda Golden Flower.png";
import polinaImg from "../assets/Polina Kondrashova.png";
import miladImg from "../assets/Milad Fakurian.png";
import erickGoldenImg from "../assets/Erick Butler.png";

function Home() {
  return (
    <div className="page-home">
      <section className="hero-section" id="explore">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">NFT Marketplace</span>
          <div className="hero-headline">
            <span>Discover Rare</span>
            <span>Collections Of</span>
            <span>Art & NFTs</span>
          </div>
          <p className="hero-subtitle">
            Create, explore, and collect digital art NFTs with the world’s leading marketplace.
          </p>
          <div className="hero-actions">
            <a className="button button-primary hero-button" href="#featured">
              EXPLORE
            </a>
            <a className="button button-secondary" href="#collections">
              CREATE NFT
            </a>
          </div>

          <div className="hero-stats hero-stats-large">
            <div>
              <strong>32k+</strong>
              <span>Artwork</span>
            </div>
            <div>
              <strong>20k+</strong>
              <span>Auctions</span>
            </div>
            <div>
              <strong>10k+</strong>
              <span>Artists</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="stacked-frame frame-back">
            <img src={hero2Img} alt="Background NFT art" />
          </div>
          <div className="stacked-frame frame-middle" />
          <div className="featured-bid-card">
            <div className="featured-bid-image">
              <img src={hero1Img} alt="NFT hero 1" />
            </div>
            <div className="featured-bid-content">
              <div className="featured-bid-top">
                <div className="author-chip">
                  <span className="author-dot" />
                  <div>
                    <strong>Laura</strong>
                    <small>0.21 Weth</small>
                  </div>
                </div>

                <div className="current-bid">
                  <span>Remaining Time</span>
                  <strong>18h : 57m : 14s</strong>
                </div>
              </div>
              <div className="featured-bid-meta">
                {/* Current Bid moves to bottom-left */}
                <div>
                  <span>Current Bid</span>
                  <strong>2.8 ETH</strong>
                </div>
                <a
                  className="button button-primary bid-button"
                  href="#collections"
                >
                  PLACE A BID
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section" id="featured">
        <div className="featured-image">
          <img src={bitcoinImg} alt="Featured NFT art" />
        </div>
        <div className="featured-copy">
          <div className="featured-copy-top">
            <span className="eyebrow">Bitcoin Art Work</span>
            <h2>Bitcoin Art Work</h2>
            <p className="featured-creator">
              Created by <strong>Jonathan Borba</strong>
            </p>
          </div>
          <div className="featured-details">
            <div className="featured-stat">
              <span>Current Bid</span>
              <strong>1.09 ETH</strong>
              <small>$1,835</small>
            </div>
            <div className="featured-stat">
              <span>Auction Ends In</span>
              <strong>18</strong>
              <div className="meta-row">Hours</div>
            </div>
            <div className="featured-stat">
              <span>&nbsp;</span>
              <strong>57</strong>
              <div className="meta-row">Minutes</div>
            </div>
            <div className="featured-stat">
              <span>&nbsp;</span>
              <strong>14</strong>
              <div className="meta-row">Seconds</div>
            </div>
          </div>
          <a
            className="button button-secondary featured-button"
            href="#collections"
          >
            View Art Work
          </a>
        </div>
      </section>

      <div className="collections-grid">
        <article
          className="collection-card card-large card-1"
          style={{ backgroundImage: `url(${sebastianGoldenImg})` }}
        >
          <div className="card-head">
            <div>
              <h3>Sebastian</h3>
              <span>Golden Flower</span>
            </div>
            <strong>2.3 ETH</strong>
          </div>
        </article>

        <article
          className="collection-card card-medium card-2"
          style={{ backgroundImage: `url(${ferhatGoldenImg})` }}
        >
          <div className="card-head">
            <div>
              <h3>Ferhat Deniz</h3>
              <span>Golden Flower</span>
            </div>
            <strong>2.3 ETH</strong>
          </div>
        </article>

        <article
          className="collection-card card-medium card-3"
          style={{ backgroundImage: `url(${javierGoldenImg})` }}
        >
          <div className="card-head">
            <div>
              <h3>Javier Miranda</h3>
              <span>Golden Flower</span>
            </div>
            <strong>2.3 ETH</strong>
          </div>
        </article>

        <article
          className="collection-card card-medium card-4"
          style={{ backgroundImage: `url(${polinaImg})` }}
        >
          <div className="card-head">
            <div>
              <h3>Polina Kondrashova</h3>
              <span>Golden Flower</span>
            </div>
            <strong>2.3 ETH</strong>
          </div>
        </article>

        <article
          className="collection-card card-large card-5"
          style={{ backgroundImage: `url(${miladImg})` }}
        >
          <div className="card-head">
            <div>
              <h3>Milad Fakurian</h3>
              <span>Golden Flower</span>
            </div>
            <strong>2.3 ETH</strong>
          </div>
        </article>

        <article
          className="collection-card card-medium card-6"
          style={{ backgroundImage: `url(${erickGoldenImg})` }}
        >
          <div className="card-head">
            <div>
              <h3>Erick Butler</h3>
              <span>Golden Flower</span>
            </div>
            <strong>2.3 ETH</strong>
          </div>
        </article>

        <div className="collections-action-row">
          <a className="button button-secondary" href="#collections">
            Explore More
          </a>
        </div>
      </div>

      <section className="artists-section" id="artists">
        <div className="artists-copy">
          <div>
            <span className="eyebrow">Popular Artists</span>
            <h2>Popular Artists</h2>
          </div>
          <a className="button button-secondary" href="/about">
            View all Artists
          </a>
        </div>

        <div className="artists-list">
          <div className="artist-badge">
            <div className="artist-avatar">
              <img src={ferhatImg} alt="Ferhat Deniz" />
            </div>
            <strong>Ferhat Deniz</strong>
          </div>
          <div className="artist-badge">
            <div className="artist-avatar">
              <img src={sebastianImg} alt="Sebastian" />
            </div>
            <strong>Sebastian</strong>
          </div>
          <div className="artist-badge">
            <div className="artist-avatar">
              <img src={javierImg} alt="Javier Miranda" />
            </div>
            <strong>Javier Miranda</strong>
          </div>
          <div className="artist-badge">
            <div className="artist-avatar">
              <img src={erickImg} alt="Erick Butler" />
            </div>
            <strong>Erick Butler</strong>
          </div>
        </div>
      </section>

      <section className="cta-section cta-home">
        <div className="cta-image">
          <img src={communityImg} alt="Join the community" />
        </div>
        <div className="cta-copy">
          <span className="eyebrow">Join The Community</span>
          <h2>Join The Community And Get The Best NFT Collection</h2>
          <a className="button button-primary" href="/contact">
            JOIN COMMUNITY
          </a>
        </div>
      </section>
    </div>
  );
}

export default Home;
