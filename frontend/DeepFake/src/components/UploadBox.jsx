

function UploadBox({ file, setFile }) {
  return (
    <div>
      
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {file && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            width="200"
          />
        </div>
      )}
    </div>
  );
}

export default UploadBox;
