import './user-card.js';
import { users } from './users.js';

const userList = document.querySelector('#user-list');
const followCount = document.querySelector('#follow-count');

function updateFollowCount() {
  // TODO: Count followed cards and update followCount.
  const followedCards = userList.querySelectorAll('user-card[followed]');
  followCount.textContent = `Following ${followedCards.length} user${followedCards.length === 1 ? '': 's'}`;
}

function renderUser(user) {
  // TODO: Create a <user-card>.
  const card = document.createElement('user-card');
  // TODO: Set the user property with the user object.
  card.user = user; // put all the info about the user into the component
  // TODO: Append the card to userList.
  userList.append(card);
}

userList.addEventListener('follow-change', (event) => {
  // TODO: Update the follow count when a card dispatches follow-change.
  console.log('follow-change', event.detail);
  updateFollowCount();
});

users.forEach(renderUser);
// Auto-follow the first user in our list (you can remove this later)
userList.querySelector('user-card')?.follow();
//                                 \/  null-chaining operator
updateFollowCount();
