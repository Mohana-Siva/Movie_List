function Card({ index, movie, desc, rate, handleEdit, handleDelete }) {
  return (
    <div className="bg-amber-50/50 backdrop-blur-2xl rounded-xl shadow-md p-4 w-250px
     hover:scale-[1.02] transition">
        <div className="bg-amber-50 rounded-sm p-4">
      <h2 className="text-sm text-black-500"></h2>
      <h2 className="text-lg font-bold uppercase text-black">{index + 1}.{movie}</h2> 

      <p className="text-md text-gray-700 mt-1 border p-2 rounded-sm">
        <span className="font-semibold"></span> {desc}
      </p>

      <h4 className="mt-2 font-semibold text-blue-500">Rating : {rate}/5
      </h4>

      <div className="flex gap-2 mt-4">
        <button
          className="bg-emerald-600 text-white hover:bg-emerald-700"
          onClick={() => handleEdit(index)}>
          Edit
        </button>

        <button
          className="bg-red-400 text-white hover:bg-red-500"
          onClick={() => handleDelete(index)}>
          Delete
        </button>
      </div>
      </div>
    </div>
  );
}

export default Card;