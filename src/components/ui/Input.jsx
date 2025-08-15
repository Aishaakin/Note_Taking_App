export default function Input({value, defaultValue, onChange}) {
    return(
        <input 
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        placeholder="Enter Your Note Taking"
        style={{
            border: "1px solid #720e9e",
            outline: "none",
            padding: "10px",
            borderRadius: "12px",
            width: "70%",
            
        }}
        />
    );
}