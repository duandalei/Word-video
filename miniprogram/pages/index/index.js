const LESSONS = [
  { id: 'l10', title: 'L10 My best friend', cn: '我的小狗朋友', count: 12, emoji: '🐶', path: '/pages/l10/l10', ready: true },
  { id: 'l9', title: 'L9 You make me smile', cn: '你让我微笑', count: 22, emoji: '😊', path: '/pkg-l9/pages/l9/l9', ready: true },
  { id: 'l8', title: "L8 I'm a little farmer", cn: '小农夫的一天', count: 22, emoji: '🧑‍🌾', path: '/pkg-l8/pages/l8/l8', ready: true },
  { id: 'l7', title: 'L7 Five little ducks', cn: '五只小鸭子', count: 20, emoji: '🦆', path: '/pkg-l7/pages/l7/l7', ready: true },
  { id: 'l6', title: 'L6 Row your boat', cn: '丛林小河', count: 17, emoji: '🚣', path: '/pkg-l6/pages/l6/l6', ready: true },
  { id: 'l5', title: 'L5 Go away mosquito', cn: '蚊子包', count: 16, emoji: '🦟', path: '/pkg-l5/pages/l5/l5', ready: true },
  { id: 'l3', title: 'L3 Rain rain go away', cn: '晴天雨天', count: 17, emoji: '🌧️', path: '/pkg-l3/pages/l3/l3', ready: true },
  { id: 'l2', title: 'L2 I have a pet cat', cn: '小猫的一天', count: 13, emoji: '🐱', path: '/pkg-l2/pages/l2/l2', ready: true },
  { id: 'l1', title: "L1 Let's go to the supermarket", cn: '从种子到大树', count: 13, emoji: '🛒', path: '/pkg-l1/pages/l1/l1', ready: true },
  { id: 'zoo', title: 'A Day at the Zoo', cn: '动物园的一天', count: 11, emoji: '🦁', path: '/pkg-zoo/pages/zoo/zoo', ready: true }
];

Page({
  data: {
    lessons: LESSONS,
    total: 163
  },

  openLesson(e) {
    const item = LESSONS[e.currentTarget.dataset.i];
    if (!item.ready) {
      wx.showToast({ title: '这一课还没移植', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: item.path });
  }
});
