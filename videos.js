/*
 * 视频文件名规则：assets/videos/{任务}-l{难度}.mp4
 * 例如 Pour 的 Level 1：assets/videos/pour-l1.mp4
 * 多个对比视频可在数组里继续添加，例如：
 * 1: [{ src: 'assets/videos/pour-l1-a.mp4', caption: 'Tool A' },
 *     { src: 'assets/videos/pour-l1-b.mp4', caption: 'Tool B' }]
 */
window.EXPERIMENT_VIDEOS = {
  pour: {
    1: [{ src: 'assets/videos/pour-l1.mp4' }],
    2: [{ src: 'assets/videos/pour-l2.mp4' }],
    3: [{ src: 'assets/videos/pour-l3.mp4' }]
  },
  sweep: {
    1: [{ src: 'assets/videos/sweep-l1.mp4' }],
    2: [{ src: 'assets/videos/sweep-l2.mp4' }],
    3: [{ src: 'assets/videos/sweep-l3.mp4' }]
  },
  oil: {
    1: [{ src: 'assets/videos/oil-l1.mp4' }],
    2: [{ src: 'assets/videos/oil-l2.mp4' }],
    3: [{ src: 'assets/videos/oil-l3.mp4' }]
  },
  place: {
    1: [{ src: 'assets/videos/place-l1.mp4' }],
    2: [{ src: 'assets/videos/place-l2.mp4' }],
    3: [{ src: 'assets/videos/place-l3.mp4' }]
  },
  pound: {
    1: [{ src: 'assets/videos/pound-l1.mp4' }],
    2: [{ src: 'assets/videos/pound-l2.mp4' }],
    3: [{ src: 'assets/videos/pound-l3.mp4' }]
  }
};
