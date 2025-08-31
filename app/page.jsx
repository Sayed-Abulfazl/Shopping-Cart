import Navbar from "./components/Navbar";
import Shop from "./components/Shop";

export default function Home() {

  return(
    <div className="w-full FCC">
      <div className="w-[100%] sm:w-[95%] lg:w-[90%] xl:w-[80%] ">
        <Navbar />
        <Shop />
      </div>
    </div>
  )

}
