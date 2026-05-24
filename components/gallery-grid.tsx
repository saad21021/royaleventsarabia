import { gallery } from "@/lib/data";

export function GalleryGrid() {
  return (
    <div className="grid auto-rows-[190px] gap-3 md:grid-cols-4">
      {gallery.map((image, index) => (
        <div key={image} className={index === 0 ? "overflow-hidden rounded-lg md:col-span-2 md:row-span-2" : "overflow-hidden rounded-lg"}>
          <img src={image} alt="Event gallery" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        </div>
      ))}
    </div>
  );
}
