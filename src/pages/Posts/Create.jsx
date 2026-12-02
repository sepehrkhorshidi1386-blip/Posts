
const CreatePost = () => {
  const submit = async (elem) => {
    elem.preventDefault();
    const formData = new FormData(elem.target);
    const data = Object.fromEntries(formData);
    

    const create = await fetch("http://localhost:3000/posts", {
      method: "POST",
      headers:{
        "content-type" : "application/json"
      },
      body: JSON.stringify(data)
    });
  };
  return (
    <>
      <form
        onSubmit={submit}
        className=" w-65 h-40 flex flex-col shadow-2xl rounded mx-auto mt-20 gap-5 p-3"
      >
        <input name="title" type="text" placeholder="title" className="inp" />
        <input name="description" type="text" placeholder="description" className="inp" />
        <button className=" bg-blue-500 py-2 cursor-pointer rounded text-xl font-semibold">
          create
        </button>
      </form>
    </>
  );
};

export default CreatePost;
