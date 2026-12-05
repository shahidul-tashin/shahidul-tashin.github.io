import { useApp } from '../context/AppContext';

export default function Footer() {
  const { content } = useApp();

  return (
    <footer className="border-t border-base-300 mt-16 py-8">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-base-content/60 font-ui">
        <p>
          © {new Date().getFullYear()} {content.footer.copyright}.
        </p>
        <p className="text-base-content/55">{content.footer.lastUpdated}</p>
      </div>
    </footer>
  );
}
