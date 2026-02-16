import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col justify-center gap-4 max-w-md border-amber-500 border-2 rounded-lg p-4 ceenter">
      <img className="w-full h-48 object-cover rounded-lg"
        src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
        alt="Vercel Logo"
        width={700}
        height={64}
        
      />
      <h3 className="text-2xl font-semibold justify-start gap-0 text-black">Red Heaven</h3>
      <p className="text-2x1">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic quos ut vero eaque optio ducimus doloribus facilis ea quisquam velit perspiciatis voluptates minima rerum consectetur sapiente, amet porro ipsum suscipit!</p>
    </div>
  );
}
