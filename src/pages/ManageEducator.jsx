import Navbar from "../components/Navbar"

export default function ManageEducator() {
  return (
    <div className="flex w-screen h-screen p-0 m-0">
      <nav className="md:w-[20%] w-screen md:static h-screen fixed">
        <Navbar />
      </nav>
      <main className="bg-yellow-100 w-[80%]"></main>
    </div>
  )
}
