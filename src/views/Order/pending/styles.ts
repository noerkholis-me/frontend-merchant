const styles = {
    boxStyled : {
        minHeight: 'calc(100vh - 85px)',
        width: "100%",
        padding: '20px',
        backgroundColor: "white",
        justifyContent: "center",
        border: "0 solid rgba(0,0,0,.125)",
        borderRadius: "0.25rem",
        boxShadow: "0 0 1px rgb(0 0 0 / 13%), 0 1px 3px rgb(0 0 0 / 20%)",
    },
    inputRoot : {
        height: 33, fontSize: 14, padding: 0
    },
    inputStyle: {
        height: 45,
        background: 'transparent',
        border: '1px solid #ced4da',
        borderRadius: 5,
        padding: 5
    },
        swatch: {
          padding: '5px',
          background: '#fff',
          borderRadius: '1px',
          boxShadow: '0 0 0 1px rgba(0,0,0,.1)',
          display: 'inline-block',
          cursor: 'pointer',
        },
        popover: {
          position: 'absolute',
          zIndex: '2',
        },
        cover: {
          position: 'fixed',
          top: '0px',
          right: '0px',
          bottom: '0px',
          left: '0px',
        },
};


export default styles;
  