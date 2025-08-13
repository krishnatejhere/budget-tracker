import '../Styles/UploadPage.css'
import UploadBtn from '../Components/UploadBtn';
import BtLogo from '../Picture/BT-Logo.png'

const UploadPage = () => {
    return(
        <div className='app-container'>
      <div className='header'>
        <img id='logo' src={BtLogo} alt='logo'></img>
      </div>
      <div className='main'>
        <div className='up-con'>
          <label>Upload the CSV file here</label>
          <UploadBtn />
        </div>
      </div>
    </div>
    )
}

export default UploadPage;
