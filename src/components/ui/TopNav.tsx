import { Volume2, VolumeX } from "lucide-react";
import { useTranslation } from "react-i18next";
import { selectLanguage } from "../../i18n";

interface Props {
  muted: boolean;
  onToggleMute: () => void;
}

export function TopNav({ muted, onToggleMute }: Props) {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = (i18n.resolvedLanguage || i18n.language).startsWith('vi') ? 'en' : 'vi';
    selectLanguage(nextLang);
  };

  return (
    <nav className="topNav" style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 28px",
      background: "rgba(245,236,215,0.85)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(138,125,101,0.18)",
      fontFamily: "Be Vietnam Pro, sans-serif",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <img
          src="/assets/brand/PapaStudio_Logo_Symbol_Black.png"
          alt="Papa Studio"
          style={{ height: 32, width: "auto", objectFit: "contain" }}
        />
        <span className="brandName" style={{ fontWeight: 800, color: "#2a2418", letterSpacing: 0.3 }}>
          {t('game.brand_name')}
        </span>
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={t('game.toggle_language', 'Chuyển ngôn ngữ')}
          style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "transparent", border: "1.5px solid #8a7d65",
            color: "#2a2418", cursor: "pointer",
            display: "grid", placeItems: "center",
            fontWeight: 800, fontSize: 13, textTransform: "uppercase"
          }}
        >
          {(i18n.resolvedLanguage || i18n.language).startsWith('vi') ? 'VI' : 'EN'}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? t('game.unmute_bgm', 'Bật âm thanh') : t('game.mute_bgm', 'Tắt âm thanh')}
          style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "transparent", border: "1.5px solid #8a7d65",
            color: "#2a2418", cursor: "pointer",
            display: "grid", placeItems: "center",
          }}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </nav>
  );
}
