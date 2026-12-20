
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Search, Upload, Play, Grid2X2, Image, Video,
  ChevronDown, ChevronLeft, ChevronRight, Sparkles,
  FolderOpen, X, Menu
} from "lucide-react";
import "./App.css";

const collections = [
  {
    title: "Nature Escapes",
    detail: "120+ photos · 15 videos",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
    icon: "nature"
  },
  {
    title: "Urban Stories",
    detail: "200+ photos · 30 videos",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
    icon: "urban"
  },
  {
    title: "Motion & Light",
    detail: "90+ photos · 20 videos",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
    icon: "motion"
  }
];

const initialMedia = [
  { id: 1, title: "Modern Architecture", type: "Photos", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=700", height: "tall" },
  { id: 2, title: "Golden Hour", type: "Photos", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700" },
  { id: 3, title: "Mountain Dreams", type: "Photos", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700", height: "tall" },
  { id: 4, title: "Purple Bloom", type: "Photos", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700" },
  { id: 5, title: "City Lights", type: "Videos", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700" },
  { id: 6, title: "Into the Wild", type: "Photos", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700", height: "tall" },
  { id: 7, title: "Ocean Stories", type: "Photos", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700" },
  { id: 8, title: "Night Drive", type: "Videos", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700" },
  { id: 9, title: "Alpine Lake", type: "Wallpapers", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=700", height: "tall" }
];

export default function App() {
  const [media, setMedia] = useState(initialMedia);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const fileInput = useRef(null);

  const visibleMedia = useMemo(() => media.filter(item => {
    const matchesCategory = category === "All" || item.type === category;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [media, category, search]);

  
const API_URL = "https://e52kq2iczf.execute-api.ap-south-1.amazonaws.com/upload";
useEffect(() => {
  async function loadMedia() {
    try {
      const response = await fetch(
        "https://e52kq2iczf.execute-api.ap-south-1.amazonaws.com/media"
      );

      if (!response.ok) {
        throw new Error("Unable to load gallery");
      }

      const result = await response.json();

      const uploadedMedia = result.items.map(item => ({
        id: item.id,
        title: item.title,
        type: item.type,
        image: item.type === "Photos" ? item.url : "",
        video: item.type === "Videos" ? item.url : "",
        height: ""
      }));

      setMedia(previous => [
        ...uploadedMedia,
        ...previous.filter(item => !String(item.id).startsWith("uploads/"))
      ]);

    } catch (error) {
      console.error("Gallery loading error:", error);
    }
  }

  loadMedia();
}, []);
const CLOUDFRONT_URL = "https://d2xvtbaabyii00.cloudfront.net";

async function handleUpload(event) {
  const files = Array.from(event.target.files || []);

  for (const file of files) {
    if (
      !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type) &&
      !["video/mp4", "video/webm"].includes(file.type)
    ) {
      alert(`${file.name}: File type not supported.`);
      continue;
    }

    if (file.size === 0 || file.size > 4 * 1024 * 1024) {
      alert(`${file.name}: File must be smaller than 4 MB.`);
      continue;
    }

    try {
      const fileData = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve(reader.result.split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type,
          fileData
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Upload failed");
      }

      alert(`${file.name} uploaded successfully to AWS S3!`);

      const mediaUrl = `${CLOUDFRONT_URL}/${result.key}`;

const preview = {
  id: result.key,
  title: file.name,
  type: file.type.startsWith("video/") ? "Videos" : "Photos",
  image: file.type.startsWith("image/") ? mediaUrl : "",
  video: file.type.startsWith("video/") ? mediaUrl : "",
  height: ""
};

setMedia(previous => [preview, ...previous]);

    } catch (error) {
      console.error("MediaVault upload error:", error);
      alert(`Upload failed: ${error.message}`);
    }
  }

  event.target.value = "";
}


  return (
    <div className="app-shell">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">M</span>
          <span>Media<span className="purple">Vault</span></span>
        </a>

        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={23} />
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a className="active" href="#discover">Discover</a>
          <a href="#gallery" onClick={() => setCategory("Photos")}>Photos</a>
          <a href="#gallery" onClick={() => setCategory("Videos")}>Videos</a>
          <a href="#collections">Collections</a>
        </nav>

        <div className="search-box">
          <Search size={19} />
          <input
            placeholder="Search photos, videos..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
          {search && <button onClick={() => setSearch("")}><X size={16}/></button>}
        </div>

        <button className="upload-button" onClick={() => fileInput.current?.click()}>
          <Upload size={17} /> Upload
        </button>
        <input ref={fileInput} type="file" accept="image/*,video/*" multiple hidden onChange={handleUpload}/>
        <div className="profile"><span>MV</span><ChevronDown size={15}/></div>
      </header>

      <main>
        <section className="hero" id="discover">
          <div className="hero-overlay"/>
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={13}/> FEATURED COLLECTION</span>
            <h1>Your world.<br/>Your <span>media.</span></h1>
            <p>A home for moments worth keeping.</p>
            <div className="hero-actions">
              <a href="#gallery" className="primary-button"><Play size={17} fill="currentColor"/> Explore library</a>
              <a href="#collections" className="secondary-button"><Grid2X2 size={17}/> Browse collections</a>
            </div>
          </div>
          <div className="hero-pagination"><span/><i/><i/></div>
          <div className="hero-arrows">
            <button aria-label="Previous"><ChevronLeft/></button>
            <button aria-label="Next"><ChevronRight/></button>
          </div>
        </section>

        <section className="section collections-section" id="collections">
          <div className="section-heading">
            <div><span className="section-kicker">CURATED FOR YOU</span><h2>Featured collections</h2></div>
            <a href="#gallery">View all <ChevronRight size={16}/></a>
          </div>
          <div className="collection-grid">
            {collections.map((item, index) => (
              <motion.article
                className="collection-card"
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
                style={{ backgroundImage: `linear-gradient(90deg,rgba(5,7,13,.78),rgba(5,7,13,.05)),url(${item.image})` }}
              >
                <div className="collection-icon">
                  {index === 0 ? <Image/> : index === 1 ? <Grid2X2/> : <Video/>}
                </div>
                <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="section-heading gallery-heading">
            <div><span className="section-kicker">DISCOVER SOMETHING NEW</span><h2>Trending this week</h2></div>
            <div className="filters">
              {["All", "Photos", "Videos", "Wallpapers"].map(filter => (
                <button key={filter} className={category === filter ? "filter active-filter" : "filter"} onClick={() => setCategory(filter)}>{filter}</button>
              ))}
            </div>
          </div>

          {visibleMedia.length ? (
            <div className="media-grid">
              {visibleMedia.map(item => (
                <motion.article
                  layout
                  className={`media-card ${item.height || ""}`}
                  key={item.id}
                  onClick={() => setSelected(item)}
                  whileHover={{ y: -4 }}
                >
                  {item.video ? (
                    <video src={item.video} muted className="media-image"/>
                  ) : (
                    <img src={item.image} alt={item.title} className="media-image" loading="lazy"/>
                  )}
                  {item.type === "Videos" && <span className="play-icon"><Play fill="white" size={19}/></span>}
                  <div className="media-caption"><span>{item.title}</span><span>{item.type}</span></div>
                </motion.article>
              ))}
            </div>
          ) : <div className="empty-state">No media found. Try another search.</div>}
        </section>

        <footer className="footer">
          <a className="brand" href="#"><span className="brand-mark">M</span><span>Media<span className="purple">Vault</span></span></a>
          <p>Your memories. Your world. All in one place.</p>
          <span>© 2026 MediaVault · Built with care</span>
        </footer>
      </main>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button className="close-lightbox"><X/></button>
          <div className="lightbox-content" onClick={event => event.stopPropagation()}>
            {selected.video ? <video src={selected.video} controls autoPlay/> : <img src={selected.image} alt={selected.title}/>}
            <h3>{selected.title}</h3>
          </div>
        </div>
      )}
    </div>
  );
}
