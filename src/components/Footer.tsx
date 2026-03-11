export default function Footer() {
  return (
    <footer className="border-t border-white/10 background/50 py-10 relative mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Copyright */}
        <div className="text-gray-400 text-sm font-light">
          &copy; {new Date().getFullYear()} Sambhav Jain. All rights reserved.
        </div>
        
        {/* Keywords / Roles */}
        <div className="flex gap-4 text-sm text-gray-500 font-medium">
          <span className="hover:text-primary transition-colors cursor-default">AI</span>
          <span>•</span>
          <span className="hover:text-primary transition-colors cursor-default">Machine Learning</span>
          <span>•</span>
          <span className="hover:text-primary transition-colors cursor-default">Developer</span>
        </div>

      </div>
    </footer>
  );
}
