import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gradient-to-br from-amber-100">
      <div className="flex flex-col justify-center gap-4 max-w-md border-amber-500 border-2 rounded-lg">
      <img 
        className="w-full rounded-lg"
        src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
        alt="Vercel Logo"
      />
      <h3 className="text-2xl font-semibold justify-start gap-0 text-black">Red Heaven</h3>
      <p className="text-1xl text-gray-500">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic quos ut vero eaque optio ducimus doloribus facilis ea quisquam velit perspiciatis voluptates minima rerum consectetur sapiente, amet porro ipsum suscipit!</p>
      <div className="flex gap-3">
        <span className="bg-amber-500 text-white px-2 py-1 mx-2 my-1 rounded-md">
          #tailwind
        </span>
        <span className="bg-amber-500 text-white px-2 py-1 mx-2 my-1 rounded-md">
          #nextjs
        </span>

      </div>
      </div>
    </div>
    
  );
}
