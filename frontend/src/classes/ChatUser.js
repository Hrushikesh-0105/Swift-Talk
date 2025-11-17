export default class ChatUser {
  constructor({ _id, fullName, email, profilePic, online = false }) {
    this._id = _id;
    this.fullName = fullName;
    this.email = email;
    this.profilePic = profilePic;
    this.online = online;
  }

  toJSON() {
    return {
      _id: this._id,
      fullName: this.fullName,
      email: this.email,
      profilePic: this.profilePic,
      online: this.online,
    };
  }
}
