export default function DotsIndicator({ itemsList, goToSpecificItem, currentIndex }) {
  return (
    <div className="flex items-center justify-center space-x-3 mt-8">
      {itemsList.map((_, index) => (
        <button key={index} onClick={() => goToSpecificItem(index)} className={` rounded-full transition-all duration-200 h-2 ${index === currentIndex ? 'bg-white w-8 ' : 'bg-gray-700 w-2 hover:scale-110 hover:bg-gray-400'}`} aria-label={`Go to testimonial ${index + 1}`} />
      ))}
    </div>
  )
}