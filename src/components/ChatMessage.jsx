import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css'

function ChatMessage({message, sender}) {
  // const message = props.message;
  // const sender = props.sender;
  //const { message, sender} = props;

  /*
  if (sender === 'robot') {
    return (
      <div>
        <img src="robot.png" alt="Robot" width="50"/>
        {message}
      </div>
    );
  }
  */

  return (
    <div className={sender==='user' ? 'chat-message-user' : 'chat-message-robot'}>
      {sender === 'robot' && 
        (<img src={RobotProfileImage} alt="Robot" className="chat-message-profile"/>
      )}
      <div className="chat-message-text">
        {message}
      </div>
      {sender === 'user' && <img src={UserProfileImage} alt="User" className="chat-message-profile"/>}
    </div>
  );
}

export default ChatMessage;
