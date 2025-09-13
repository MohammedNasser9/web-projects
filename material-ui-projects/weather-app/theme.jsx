const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // 🌞 Light Mode (أجواء نهارية هادية)
          primary: { main: "#0284c7" }, // أزرق سماوي
          secondary: { main: "#f59e0b" }, // برتقالي دافئ (شمس)
          background: {
            default: "#e0f7fa", // أزرق سماوي فاتح جدًا
            paper: "#ffffff", // كروت بيضاء
          },
          text: {
            primary: "#0f172a", // أسود مزرق
            secondary: "#475569", // رمادي بارد
          },
        }
      : {
          // 🌙 Dark Mode (ليل هادي واحترافي)
          primary: { main: "#38bdf8" }, // أزرق فاتح متوهج
          secondary: { main: "#fbbf24" }, // أصفر ذهبي (قمر/نجوم)
          background: {
            default: "#0f172a", // كحلي داكن جدًا
            paper: "#1e293b", // كروت أفتح شوية
          },
          text: {
            primary: "#f8fafc", // أبيض مائل للأزرق
            secondary: "#94a3b8", // رمادي فاتح
          },
        }),
  },

  // ✨ Gradients (تعكس الجو)
  customGradients: {
    main:
      mode === "light"
        ? "linear-gradient(135deg, #38bdf8, #fbbf24)" // أزرق نهاري + أصفر شمس
        : "linear-gradient(135deg, #0f172a, #38bdf8)", // أزرق ليلي
    accent:
      mode === "light"
        ? "linear-gradient(135deg, #bae6fd, #fef3c7)" // سماوي فاتح + أصفر باهت
        : "linear-gradient(135deg, #1e293b, #334155)", // درجات رمادي كونية
  },

  shape: { borderRadius: 18 },

  typography: {
    fontFamily: "Poppins, Arial, sans-serif",
    h2: { fontSize: "2.2rem", fontWeight: 700 },
    body1: { fontSize: "1rem" },
  },

  shadows:
    mode === "light"
      ? [
          "none",
          "0px 4px 10px rgba(2,132,199,0.15)", // ظل أزرق فاتح
        ]
      : [
          "none",
          "0px 4px 12px rgba(56,189,248,0.25)", // ظل أزرق متوهج بسيط
        ],
});

export default getDesignTokens;
