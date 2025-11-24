export default function QuoteBlock() {
  return (
    <div className="p-6">
      <blockquote className="font-serif text-2xl italic text-gray-700 border-l-4 border-indigo-500 pl-4">
        "The best developers are those who build simple, highly readable systems
        that require minimal effort to maintain."
      </blockquote>
      <cite className="font-mono text-sm uppercase text-gray-500">
        – Robert C. Martin, Clean Code
      </cite>
    </div>
  );
}
