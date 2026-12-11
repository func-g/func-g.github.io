/*
 * 视频配置：五个任务 × 三种难度。
 * 目前 15 组都用同一个占位视频。后续只需修改对应的 src 路径。
 * 每个难度的数组可以放多个视频，例如：
 * 1: [{ src: 'assets/videos/pour-level1-a.mp4' },
 *     { src: 'assets/videos/pour-level1-b.mp4', caption: 'Another unseen tool' }]
 * 可选字段：poster（封面图路径）、caption（视频说明）。
 */
window.EXPERIMENT_VIDEOS = {
  pour: {
    1: [{ src: 'assets/videos/button-act.mp4' }],
    2: [{ src: 'assets/videos/button-act.mp4' }],
    3: [{ src: 'assets/videos/button-act.mp4' }]
  },
  sweep: {
    1: [{ src: 'assets/videos/button-act.mp4' }],
    2: [{ src: 'assets/videos/button-act.mp4' }],
    3: [{ src: 'assets/videos/button-act.mp4' }]
  },
  oil: {
    1: [{ src: 'assets/videos/button-act.mp4' }],
    2: [{ src: 'assets/videos/button-act.mp4' }],
    3: [{ src: 'assets/videos/button-act.mp4' }]
  },
  place: {
    1: [{ src: 'assets/videos/button-act.mp4' }],
    2: [{ src: 'assets/videos/button-act.mp4' }],
    3: [{ src: 'assets/videos/button-act.mp4' }]
  },
  pound: {
    1: [{ src: 'assets/videos/button-act.mp4' }],
    2: [{ src: 'assets/videos/button-act.mp4' }],
    3: [{ src: 'assets/videos/button-act.mp4' }]
  }
};
