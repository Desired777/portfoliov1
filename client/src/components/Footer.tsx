export default function Footer() {
  return (
    <footer className="py-12 px-4" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div
          className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 rounded-2xl p-6 hover-elevate transition-all duration-300"
          style={{
            boxShadow: "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          <p className="text-center text-foreground/80 text-lg" data-testid="text-footer">
            Made with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
