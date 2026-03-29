const mongoose = require('mongoose');

const investorSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String, // hashed
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Idea' }],
  notifications: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Notification' }]
});

useEffect(() => {
  fetch(`${apiBaseUrl}/api/ideas?email=${encodeURIComponent(user.email)}`)
    .then(res => res.json())
    .then(setIdeas);
}, [user.email]);

module.exports = mongoose.model('Investor', investorSchema);
