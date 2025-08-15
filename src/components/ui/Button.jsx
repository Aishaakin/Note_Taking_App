export default function Button({ type, btnName, handleOnclick}) {
    return(
        <button
        type={type || "submit"}
        style={{
            backgroundColor: "#EE82EE",
            cursor: "pointer",
            border: "none",
            color: "white",
            fontSize: "16px",
            borderRadius: "18px",
            width: "20%",
        }}
        onClick={handleOnclick}
        >
        {btnName || 'Submit'}
        </button>
    );
}