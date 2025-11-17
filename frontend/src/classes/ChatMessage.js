export default class ChatMessage {
  constructor({ _id, senderId, receiverId, text, image, createdAt }) {
    this._id = _id;
    this.senderId = senderId;
    this.receiverId = receiverId;
    this.text = text;
    this.image = image;
    this.createdAt = createdAt ? new Date(createdAt) : new Date();
  }

  // Convert to plain JSON (for sending to backend or storing)
  toJSON() {
    return {
      _id: this._id,
      senderId: this.senderId,
      receiverId: this.receiverId,
      text: this.text,
      image: this.image,
      createdAt: this.createdAt,
    };
  }

  formattedTime() {
    return this.createdAt.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  formattedDateLabel() {
    const today = new Date();
    const msgDate = this.createdAt;

    const isToday = msgDate.toDateString() === today.toDateString();

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    const isYesterday = msgDate.toDateString() === yesterday.toDateString();

    if (isToday) return "Today";
    if (isYesterday) return "Yesterday";

    return msgDate.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  isFromUser(userId) {
    return this.senderId === userId;
  }

  hasText() {
    return Boolean(this.text && this.text.trim() !== "");
  }

  hasImage() {
    return Boolean(this.image);
  }

  static groupByDate(messages) {
    return messages.reduce((acc, msg) => {
        const dateKey = msg.createdAt.toDateString();
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(msg);
        return acc;
    }, {});
  }
}
