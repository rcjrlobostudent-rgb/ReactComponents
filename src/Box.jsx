const Box = ({ subjectCode }) => {
  const boxStyle = {
    backgroundColor: '#FFC0CB',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '160px',
    width: '160px',
    margin: '20px auto',
    border: '3px solid #000',
    borderRadius: '0px'
  };

  return (
    <div style={boxStyle}>
      <h2 style={{ fontSize: '20px', margin: '0' }}>{subjectCode}</h2>
    </div>
  );
};

export default Box;