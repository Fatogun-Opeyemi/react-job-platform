import RotateLoader from 'react-spinners/RotateLoader';

const override = {
    display : 'block',
}

const Loader = ({ loading }) => {
  return (

    <RotateLoader
        color="red" 
        size={20}
        loading={loading}
        cssOverride={override}
    />
    )
}

export default Loader