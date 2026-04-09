import style from "./App.module.css";
function Input({ shwVal }) {
  const handleReadOnly = () => {
    console.log("Hello Input Button");
  };
  return (
    <>
      <input
        type="text"
        className={style.input}
        value={shwVal}
        onChange={handleReadOnly}
      />
    </>
  );
}

export default Input;
