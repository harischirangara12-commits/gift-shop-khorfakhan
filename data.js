var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrance",
      "name": "ENTRANCE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0.00251024381926257,
        "pitch": 0.059668580778431846,
        "fov": 1.4390866472079973
      },
      "linkHotspots": [
        {
          "yaw": 0.033231978758241354,
          "pitch": -0.011219006717011482,
          "rotation": 3.141592653589793,
          "target": "1-counter-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-counter-view",
      "name": "COUNTER VIEW",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0.0011023342086247112,
        "pitch": -0.02360498535095701,
        "fov": 1.4390866472079973
      },
      "linkHotspots": [
        {
          "yaw": -3.0153023658687914,
          "pitch": 0.06771359457607495,
          "rotation": 3.141592653589793,
          "target": "0-entrance"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "GIFT SHOP_KHORFAKHAN",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
