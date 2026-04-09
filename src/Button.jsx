import style from "./Button.module.css";
function Button({ btnValue, calButton }) {
  return (
    <>
      <div className={style.btnContainer}>
        {btnValue.map((value) => {
          return (
            <button
              key={value}
              className={style.button}
              onClick={() => calButton(value)}
            >
              {value}
            </button>
          );
        })}
      </div>
    </>
  );
}

export default Button;
