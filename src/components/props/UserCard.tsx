const defaultAvatar = "https://placehold.co/128?text=no+photo";

export function UserCard(props) {
  if (!props) return <>No users</>;

  return (
    <div className="user-card">
      <img
        src={props.avatar ? props.avatar : defaultAvatar}
        alt="User avatar"
      />
      <h2>Name: {props.name}</h2>
      <p>Age: {props.age < 18 ? "🔞 " + props.age : props.age}</p>
      <p>Email: {props.email}</p>
    </div>
  );
}
