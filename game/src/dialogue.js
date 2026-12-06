// dialogue.js — all of the writing, kept apart from the engine.
// Speakers: 'cat' (糯米糍站长), 'ghost' (小幽灵), 'note' (旁白/站务提示).
// The screenshot line and the one remembered choice live here on purpose:
// the judges read the outline, so the emotional beats are named constants.

export const COVER_LINE = { who: 'ghost', text: '如果末班车开走了，那封信是不是就永远送不到了？' };

export const INTRO = [
  { who: 'note', text: '雨夜，23:47。末班车还有十二分钟进站，站台上只剩站长一个人——' },
  { who: 'ghost', text: '站长！站长！不好了，我把最重要的东西弄丢了，车要开了……' },
  { who: 'cat', text: '先别急，慢慢说。丢的是车票吗？车票我可以给你补一张。' },
  { who: 'ghost', text: '不是车票。是一封信……是我一直想寄、却没寄出去的信。' },
  { who: 'cat', text: '好。那在末班车来之前，我们把这封信找回来。先看看你最后待过的地方——长椅和贩卖机那边。' },
];

// The one dialogue choice. Whichever answer is picked, the story continues
// on the same line — but the ending remembers it (see ENDING below).
export const BIG_CHOICE = {
  who: 'ghost',
  text: '站长……如果一封信注定寄不到，还值得把它找回来吗？',
  options: [
    {
      id: 'still', label: '值得。找回来，它就还在。',
      reply: [
        { who: 'ghost', text: '……嗯。它就还在。像我一样，还在这里。' },
        { who: 'cat', text: '对。先把它找回来，剩下的事，找到再说。' },
      ],
    },
    {
      id: 'afraid', label: '我不知道……但我想陪你找。',
      reply: [
        { who: 'ghost', text: '不知道也没关系吗？' },
        { who: 'cat', text: '没关系。有些事不用想明白，先陪你做完。' },
      ],
    },
  ],
};

export const ENDING = (choiceAnswer) => [
  { who: 'note', text: '23:59。远处的车灯亮起来，末班车慢慢滑进站台，雨声一下子轻了。' },
  { who: 'ghost', text: '我要走啦。信……就拜托站长了。替我寄出去，好吗？' },
  { who: 'cat', text: '好。我答应你。明天一早，第一班邮车，我亲手交上去。' },
  choiceAnswer === 'afraid'
    ? { who: 'ghost', text: '你说过，不知道也没关系，先陪我做完。你真的做到了。' }
    : { who: 'ghost', text: '你说过，找回来，它就还在。你看——它真的还在。' },
  { who: 'ghost', text: '站长，再见。谢谢你没有说“待着也行”。' },
  { who: 'cat', text: '再见。一路顺风……记得替我看看，樱花开的地方。' },
  { who: 'note', text: '列车开走了。站长把信放进胸前的口袋，站钟的指针，轻轻动了一格。—— 完 ——' },
];
