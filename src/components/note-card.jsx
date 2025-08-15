export default function NoteCard({
  note,
  handleEdit,
  handleDuplicate,
  handleDelete,
  handleMove,
  hasmove,
}) {
  return (
    <div style={{ marginTop: "10px" }}>
      <div
        style={{
          backgroundColor: "#E6E6FA",
          padding: "5px 14px",
          borderRadius: "9px",
        }}
      >
        <p
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          color: "#6a5acd",
          marginBottom: "10px",
        }}
        >{note}</p>

        <div
          style={{
            cursor: "pointer",
            display: "flex",
            gap: "20px",
            borderTop: "3px solid #6a5acd",
            marginBottom: "30px",
            fontSize: "12px",
          }}
        >
          <button
            onClick={handleEdit}
            style={{
              border: "10px solid white",
              padding: "10px 18px",
              borderRadius: "4px",
              backgroundColor: "#e0b0ff",
              color: "white",
              marginTop: "30px",
              cursor: "pointer", 
              transition: "background-color 0.3s ease",
            }}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            style={{
              border: "10px solid white",
              padding: "10px 10px",
              borderRadius: "4px",
               backgroundColor: "#e0b0ff",
              color: "white",
               marginTop: "30px",
               cursor: "pointer", 
              transition: "background-color 0.3s ease",
            }}
          >
            Delete
          </button>
          {hasmove && (
            <button
              style={{
                border: "10px solid white",
                padding: "10px 18px",
                borderRadius: "4px",
                backgroundColor: "#e0b0ff",
              color: "white",
               marginTop: "30px",
               cursor: "pointer", 
              transition: "background-color 0.3s ease",
              }}
              onClick={handleMove}
            >
              Move
            </button>
          )}
          <button
            onClick={handleDuplicate}
            style={{
              border: "10px solid white",
              padding: "10px 10px",
              borderRadius: "4px",
              backgroundColor: "#e0b0ff",
              color: "white",
               marginTop: "30px",
               cursor: "pointer", 
              transition: "background-color 0.3s ease",
            }}
          >
            Duplicate
          </button>
        </div>
      </div>
    </div>
  );
}