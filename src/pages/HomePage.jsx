import { useState } from "react";
import Card from "../components/Card";
import Swal from "sweetalert2";
function HomePage() {
    const [movie, setMovie] = useState("");
    const [desc, setDesc] = useState("");
    const [rate, setRate] = useState();

    const [list, setList] = useState([]);

    function handleAdd(e) {

        if (movie.trim() != "" && desc.trim() != "" && rate != 0) {
            let obj = {
                movie: movie,
                desc: desc,
                rate: rate
            }

            list.push(obj)
            setList([...list])
            setMovie("")
            setDesc("")
            setRate(0)
        }

    }
    function handleEdit(idx) {

        Swal.fire({
            title: "Edit Movie",
            html: `
            <input id="swal-idx" class="swal2-input" placeholder="Enter Index" value="">
            <input id="swal-desc" class="swal2-input" placeholder="Enter Description" value="">
            <input id="swal-rate" class="swal2-input" placeholder="Enter Rating" value="">

        `,
            showCancelButton: true,
            confirmButtonText: "Update"
        }).then(result => {

            if (!result.isConfirmed) return;
            let iddx = document.getElementById("swal-idx").value;
            let newDesc = document.getElementById("swal-desc").value;
            let newRate = document.getElementById("swal-rate").value;
            if(list.length>=iddx){
              let newidx = iddx;
            }

            let temp = [];
            for (let i = 0; i < list.length; i++) {
                if (idx == i) {
                    let newObj = {
                        movie: list[i].movie,
                        desc: newDesc,
                        rate: newRate,
                    };
                    temp.unshift(newObj);
                } else {
                    temp.unshift(list[i]);
                }
            }
            setList([...temp]);
        });
    }
    function handleDelete(idx) {
        Swal.fire({
            title: "Are you sure about deleting?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Delete"
        }).then((result) => {

            if (result.isConfirmed) {
                let temp = [];
                for (let i = 0; i < list.length; i++) {
                    if (i != idx) temp.unshift(list[i]);
                }
                setList([...temp]);
                Swal.fire({
                    icon: "success",
                    title: "Deleted",
                    showConfirmButton: false,
                    timer: 1000
                });
            }
        });


    }

    return (
  <>
<main className="w-screen min-h-screen flex flex-col items-center justify-start font-mono
 bg-[url('./images/bg.jpg')] bg-cover bg-center bg-no-repeat">

  <div className="w-full min-h-screen bg-black/40 flex flex-col items-center">

    <h1 className="text-3xl font-bold text-white mt-10 mb-6 tracking-wide">
      Movie List App
    </h1>

    <section className="bg-white/50 backdrop-blur-2xl rounded-xl shadow-lg p-6  max-w-md">
      <input
        type="text"
        placeholder="Enter Movie Name"
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
        className="w-full mb-2"
      />

      <input
        type="number"
        placeholder="Rating out of 5"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        className="w-full mb-2"
      />

      <textarea
        placeholder="Add Movie Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="w-full mb-3"
      />

      <button
        onClick={handleAdd}
        className="w-full bg-orange-800 text-white hover:bg-orange-700">
        Add Movie
      </button>
    </section>

    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-8">
      {list.map((value, index) => (
        <Card
          key={index}
          index={index}
          movie={value.movie}
          desc={value.desc}
          rate={value.rate}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      ))}
    </section>

  </div>
</main>

  </>
);

}
export default HomePage;