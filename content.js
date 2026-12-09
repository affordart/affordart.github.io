window.AFFORDART = {
  "localPreview": false,
  "projectTitle": "AffordArt: Generating Interaction-Ready Articulated 3D Assets for Robotic Manipulation",
  "authors": [
    {
      "name": "Yuhan Gao",
      "affiliations": [
        1
      ],
      "url": null,
      "markers": ""
    },
    {
      "name": "Shuhan Jiang",
      "affiliations": [
        2
      ],
      "url": null,
      "markers": ""
    },
    {
      "name": "Zhi Jing",
      "affiliations": [
        3
      ],
      "url": null,
      "markers": ""
    },
    {
      "name": "Jicong Ao",
      "affiliations": [
        4
      ],
      "url": null,
      "markers": ""
    },
    {
      "name": "Peng Liu",
      "affiliations": [
        1
      ],
      "url": null,
      "markers": "*"
    },
    {
      "name": "Chenjia Bai",
      "affiliations": [
        4
      ],
      "url": null,
      "markers": "*"
    }
  ],
  "resources": {
    "Paper": "https://arxiv.org/abs/2612.10836",
    "Code": null,
    "Dataset": null,
    "Models": null,
    "Supplementary": null
  },
  "bibtex": "@misc{gao2026affordartgeneratinginteractionreadyarticulated,\n      title={AffordArt: Generating Interaction-Ready Articulated 3D Assets for Robotic Manipulation}, \n      author={Yuhan Gao and Shuhan Jiang and Zhi Jing and Jicong Ao and Peng Liu and Chenjia Bai},\n      year={2026},\n      eprint={2612.10836},\n      archivePrefix={arXiv},\n      primaryClass={cs.CV},\n      url={https://arxiv.org/abs/2612.10836}, \n}",
  "heroVideo": {
    "src": "assets/media/hero-assets-sim-real-v1.mp4",
    "type": "video",
    "poster": "assets/media/hero-assets-sim-real-v1-poster.jpg"
  },
  "demoVideo": {
    "src": "assets/media/demo-paper-sync.mp4",
    "type": "video",
    "poster": "assets/media/demo-user-3245-poster.jpg",
    "label": "Complete project film · 1:12",
    "muted": false
  },
  "abstract": "Interaction-ready articulated 3D assets require accurate geometry, kinematic structures, and localized affordances for robotic manipulation. Existing articulated asset generation methods primarily focus on geometry and kinematics, with only a few providing part-level affordances that offer limited guidance for identifying local contact regions. To address this limitation, we propose AffordArt, an affordance-aware framework that takes a single image, its 2D part masks, and the total number of parts as input to jointly generate geometry, part segmentation, joint parameters, and voxel-level prehensile and non-prehensile affordances. AffordArt combines pretrained 3D geometric priors with a part-aware articulation branch in a dual-branch architecture. A Part-Aware Module (PAM) aggregates voxel features and models inter-part relationships for kinematic prediction, while its output is fused with voxel features to predict fine-grained affordances. We also use part visual tokens to provide consistent part-level visual cues for variational autoencoder (VAE) encoding and latent generation. In addition, we augment PartNet-Mobility assets with fine-grained 3D affordance annotations aligned with geometry and part identities through a semi-automatic pipeline. Extensive experiments show that AffordArt outperforms existing methods in geometry and articulation generation, while its generated affordances facilitate robotic interaction data collection in simulation. Real-to-sim-to-real evaluations further demonstrate the feasibility of directly replaying complete simulation trajectories on real objects.",
  "figures": {
    "overview": {
      "src": "assets/figures/overview.png?v=paper-sync-20261111",
      "caption": "Overview of AffordArt: semi-automatic affordance annotation, articulated asset generation, and real-to-sim-to-real trajectory replay.",
      "width": 1920,
      "height": 2400
    },
    "method": {
      "src": "assets/figures/method.png?v=model-v08-20261116-caption",
      "caption": "AffordArt architecture. The affordance-aware articulated VAE and conditional latent generation model produce geometry, part segmentation, joints, and localized affordances. Red and blue indicate prehensile and non-prehensile regions.",
      "width": 2400,
      "height": 1788
    },
    "annotation": {
      "src": "assets/figures/annotation.png?v=paper-sync-20261111",
      "caption": "Semi-automatic affordance annotation. Rule-based candidate regions are refined through human review and voxel-label editing. Red and blue indicate prehensile and non-prehensile regions; gray denotes the remaining surface voxels.",
      "width": 2400,
      "height": 1080
    },
    "comparison": {
      "src": "assets/figures/comparison.png",
      "caption": "Qualitative asset generation comparison in initial and articulated states.",
      "width": 2400,
      "height": 960
    },
    "coverage": {
      "src": "assets/figures/contact-coverage.png?v=paper-sync-20261111",
      "caption": "Contact coverage. Numbers indicate SR (%) / contact coverage. Red cells contain successful contact targets; blue shows the reference grid.",
      "width": 2400,
      "height": 1497
    },
    "positions": {
      "src": "assets/figures/varying-position.png?v=paper-sync-20261111",
      "caption": "Trajectory collection at varying object positions. Each row shows an interaction sequence at the same sampled position. Insets show action frames, circles highlight interaction regions, and symbols indicate success or failure.",
      "width": 2400,
      "height": 1497
    },
    "crossEmbodiment": {
      "src": "assets/figures/cross-embodiment.png",
      "caption": "Cross-embodiment trajectory collection. Rows correspond to robots; columns show drawer, dishwasher, and faucet tasks. The robots share predicted affordances and action frames for each task.",
      "width": 2400,
      "height": 1498
    },
    "replay": {
      "src": "assets/figures/real-replay.png",
      "caption": "Real-to-sim-to-real trajectory replay. Simulation above, real-world execution below.",
      "width": 2400,
      "height": 2298
    }
  },
  "assets": [
    {
      "id": "Bottle_6430",
      "name": "Bottle",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Bottle_6430/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Bottle_6430/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Bottle_6430/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Bottle_6430/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Bottle_6430/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Bottle_6430/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Bottle_6430/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Bottle_6430/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Bottle_6430/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Bottle_6430/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Box_100671",
      "name": "Box",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Box_100671/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Box_100671/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Box_100671/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Box_100671/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Box_100671/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Box_100671/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Box_100671/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Box_100671/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Box_100671/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Box_100671/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Bucket_100465",
      "name": "Bucket",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Bucket_100465/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Bucket_100465/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Bucket_100465/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Bucket_100465/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Bucket_100465/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Bucket_100465/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Bucket_100465/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Bucket_100465/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Bucket_100465/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Bucket_100465/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Dishwasher_12587",
      "name": "Dishwasher",
      "status": "Available",
      "partCount": 3,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Dishwasher_12587/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Dishwasher_12587/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Dishwasher_12587/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Dishwasher_12587/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Dishwasher_12587/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Dishwasher_12587/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Dishwasher_12587/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Dishwasher_12587/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Dishwasher_12587/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Dishwasher_12587/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Dispenser_103408",
      "name": "Dispenser",
      "status": "Available",
      "partCount": 3,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Dispenser_103408/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Dispenser_103408/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Dispenser_103408/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Dispenser_103408/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Dispenser_103408/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Dispenser_103408/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Dispenser_103408/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Dispenser_103408/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Dispenser_103408/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Dispenser_103408/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Display_4628",
      "name": "Display",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Display_4628/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Display_4628/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Display_4628/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Display_4628/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Display_4628/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Display_4628/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Display_4628/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Display_4628/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Display_4628/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Display_4628/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Eyeglasses_101326",
      "name": "Eyeglasses",
      "status": "Available",
      "partCount": 3,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Eyeglasses_101326/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Eyeglasses_101326/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Eyeglasses_101326/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Eyeglasses_101326/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Eyeglasses_101326/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Eyeglasses_101326/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Eyeglasses_101326/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Eyeglasses_101326/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Eyeglasses_101326/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Eyeglasses_101326/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Faucet_1435",
      "name": "Faucet",
      "status": "Available",
      "partCount": 3,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Faucet_1435/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Faucet_1435/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Faucet_1435/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Faucet_1435/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Faucet_1435/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Faucet_1435/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Faucet_1435/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Faucet_1435/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Faucet_1435/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Faucet_1435/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "FoldingChair_100562",
      "name": "Folding Chair",
      "status": "Available",
      "partCount": 3,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/FoldingChair_100562/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/FoldingChair_100562/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/FoldingChair_100562/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/FoldingChair_100562/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/FoldingChair_100562/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/FoldingChair_100562/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/FoldingChair_100562/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/FoldingChair_100562/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/FoldingChair_100562/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/FoldingChair_100562/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Kettle_103222",
      "name": "Kettle",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Kettle_103222/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Kettle_103222/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Kettle_103222/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Kettle_103222/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Kettle_103222/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Kettle_103222/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Kettle_103222/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Kettle_103222/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Kettle_103222/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Kettle_103222/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "KitchenPot_100051",
      "name": "Kitchen Pot",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/KitchenPot_100051/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/KitchenPot_100051/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/KitchenPot_100051/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/KitchenPot_100051/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/KitchenPot_100051/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/KitchenPot_100051/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/KitchenPot_100051/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/KitchenPot_100051/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/KitchenPot_100051/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/KitchenPot_100051/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Laptop_11581",
      "name": "Laptop",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Laptop_11581/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Laptop_11581/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Laptop_11581/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Laptop_11581/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Laptop_11581/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Laptop_11581/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Laptop_11581/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Laptop_11581/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Laptop_11581/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Laptop_11581/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Refrigerator_10036",
      "name": "Refrigerator",
      "status": "Available",
      "partCount": 5,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Refrigerator_10036/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Refrigerator_10036/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Refrigerator_10036/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Refrigerator_10036/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Refrigerator_10036/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Refrigerator_10036/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Refrigerator_10036/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Refrigerator_10036/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Refrigerator_10036/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Refrigerator_10036/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Scissors_10889",
      "name": "Scissors",
      "status": "Available",
      "partCount": 3,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Scissors_10889/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Scissors_10889/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Scissors_10889/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Scissors_10889/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Scissors_10889/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Scissors_10889/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Scissors_10889/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Scissors_10889/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Scissors_10889/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Scissors_10889/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Stapler_103283",
      "name": "Stapler",
      "status": "Available",
      "partCount": 3,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Stapler_103283/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Stapler_103283/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Stapler_103283/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Stapler_103283/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Stapler_103283/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Stapler_103283/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Stapler_103283/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Stapler_103283/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Stapler_103283/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Stapler_103283/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "StorageFurniture_46045",
      "name": "Storage Furniture",
      "status": "Available",
      "partCount": 5,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/StorageFurniture_46045/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/StorageFurniture_46045/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/StorageFurniture_46045/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/StorageFurniture_46045/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/StorageFurniture_46045/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/StorageFurniture_46045/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/StorageFurniture_46045/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/StorageFurniture_46045/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/StorageFurniture_46045/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/StorageFurniture_46045/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Suitcase_101049",
      "name": "Suitcase",
      "status": "Available",
      "partCount": 6,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Suitcase_101049/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Suitcase_101049/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Suitcase_101049/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Suitcase_101049/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Suitcase_101049/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Suitcase_101049/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Suitcase_101049/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Suitcase_101049/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Suitcase_101049/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Suitcase_101049/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "Table_26073",
      "name": "Table",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/Table_26073/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/Table_26073/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/Table_26073/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/Table_26073/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/Table_26073/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/Table_26073/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/Table_26073/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/Table_26073/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/Table_26073/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/Table_26073/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "TrashCan_103010",
      "name": "Trash Can",
      "status": "Available",
      "partCount": 4,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/TrashCan_103010/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/TrashCan_103010/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/TrashCan_103010/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/TrashCan_103010/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/TrashCan_103010/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/TrashCan_103010/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/TrashCan_103010/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/TrashCan_103010/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/TrashCan_103010/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/TrashCan_103010/motion-v3/affordances_poster.png"
      }
    },
    {
      "id": "USB_100072",
      "name": "USB",
      "status": "Available",
      "partCount": 2,
      "description": "Synchronized joint motion. Red points: prehensile; blue points: non-prehensile.",
      "thumbnail": "assets/media/generated/USB_100072/motion-v3/thumbnail.png",
      "preview": {
        "src": "assets/media/generated/USB_100072/motion-v3/preview.mp4",
        "type": "video"
      },
      "rgb": {
        "src": "assets/media/generated/USB_100072/input_rgb.png",
        "type": "image"
      },
      "mask": {
        "src": "assets/media/generated/USB_100072/input_mask.png",
        "type": "image"
      },
      "texture": {
        "src": "assets/media/generated/USB_100072/motion-v3/texture.mp4",
        "type": "video",
        "poster": "assets/media/generated/USB_100072/motion-v3/texture_poster.png"
      },
      "parts": {
        "src": "assets/media/generated/USB_100072/motion-v3/parts.mp4",
        "type": "video",
        "poster": "assets/media/generated/USB_100072/motion-v3/parts_poster.png"
      },
      "affordances": {
        "src": "assets/media/generated/USB_100072/motion-v3/affordances.mp4",
        "type": "video",
        "poster": "assets/media/generated/USB_100072/motion-v3/affordances_poster.png"
      }
    }
  ],
  "realTasks": [
    {
      "id": "laptop",
      "name": "Laptop",
      "thumbnail": "assets/media/robot/real2sim2real/Laptop_10626/real-display-v9-poster.jpg",
      "simulation": {
        "src": "assets/media/robot/real2sim2real/Laptop_10626/simulation-aligned.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Laptop_10626/simulation.jpg"
      },
      "real": {
        "src": "assets/media/robot/real2sim2real/Laptop_10626/real-display-v9.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Laptop_10626/real-display-v9-poster.jpg"
      },
      "alignment": {
        "fps": 30,
        "frames": 531,
        "anchors": [
          {
            "real_frame": 0,
            "sim_frame": 0
          },
          {
            "real_frame": 78,
            "sim_frame": 21
          },
          {
            "real_frame": 174,
            "sim_frame": 84
          },
          {
            "real_frame": 261,
            "sim_frame": 159
          },
          {
            "real_frame": 303,
            "sim_frame": 198
          },
          {
            "real_frame": 344,
            "sim_frame": 237
          },
          {
            "real_frame": 408,
            "sim_frame": 279
          },
          {
            "real_frame": 530,
            "sim_frame": 316
          }
        ]
      },
      "playback": {
        "startFrame": 0,
        "endFrameExclusive": 420
      }
    },
    {
      "id": "dispenser",
      "name": "Dispenser",
      "thumbnail": "assets/media/robot/real2sim2real/Dispenser_clear_dispenser/real-display-v9-poster.jpg",
      "simulation": {
        "src": "assets/media/robot/real2sim2real/Dispenser_clear_dispenser/simulation-aligned.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Dispenser_clear_dispenser/simulation.jpg"
      },
      "real": {
        "src": "assets/media/robot/real2sim2real/Dispenser_clear_dispenser/real-display-v9.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Dispenser_clear_dispenser/real-display-v9-poster.jpg"
      },
      "alignment": {
        "fps": 30,
        "frames": 335,
        "anchors": [
          {
            "real_frame": 0,
            "sim_frame": 0
          },
          {
            "real_frame": 54,
            "sim_frame": 21
          },
          {
            "real_frame": 99,
            "sim_frame": 75
          },
          {
            "real_frame": 144,
            "sim_frame": 141
          },
          {
            "real_frame": 195,
            "sim_frame": 150
          },
          {
            "real_frame": 234,
            "sim_frame": 156
          },
          {
            "real_frame": 294,
            "sim_frame": 195
          },
          {
            "real_frame": 334,
            "sim_frame": 245
          }
        ]
      },
      "playback": {
        "startFrame": 0,
        "endFrameExclusive": 270
      }
    },
    {
      "id": "toaster",
      "name": "Toaster",
      "thumbnail": "assets/media/robot/real2sim2real/Toaster_green/real-display-v9-poster.jpg",
      "simulation": {
        "src": "assets/media/robot/real2sim2real/Toaster_green/simulation-aligned.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Toaster_green/simulation.jpg"
      },
      "real": {
        "src": "assets/media/robot/real2sim2real/Toaster_green/real-display-v9.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Toaster_green/real-display-v9-poster.jpg"
      },
      "alignment": {
        "fps": 30,
        "frames": 509,
        "anchors": [
          {
            "real_frame": 0,
            "sim_frame": 0
          },
          {
            "real_frame": 78,
            "sim_frame": 21
          },
          {
            "real_frame": 141,
            "sim_frame": 81
          },
          {
            "real_frame": 225,
            "sim_frame": 144
          },
          {
            "real_frame": 288,
            "sim_frame": 186
          },
          {
            "real_frame": 363,
            "sim_frame": 219
          },
          {
            "real_frame": 508,
            "sim_frame": 261
          }
        ]
      },
      "playback": {
        "startFrame": 0,
        "endFrameExclusive": 375
      }
    },
    {
      "id": "bucket",
      "name": "Bucket",
      "thumbnail": "assets/media/robot/real2sim2real/Bucket_bucket/real-display-v9-poster.jpg",
      "simulation": {
        "src": "assets/media/robot/real2sim2real/Bucket_bucket/simulation-aligned.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Bucket_bucket/simulation.jpg"
      },
      "real": {
        "src": "assets/media/robot/real2sim2real/Bucket_bucket/real-display-v9.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Bucket_bucket/real-display-v9-poster.jpg"
      },
      "alignment": {
        "fps": 30,
        "frames": 600,
        "anchors": [
          {
            "real_frame": 0,
            "sim_frame": 0
          },
          {
            "real_frame": 84,
            "sim_frame": 21
          },
          {
            "real_frame": 180,
            "sim_frame": 78
          },
          {
            "real_frame": 258,
            "sim_frame": 141
          },
          {
            "real_frame": 282,
            "sim_frame": 165
          },
          {
            "real_frame": 315,
            "sim_frame": 198
          },
          {
            "real_frame": 366,
            "sim_frame": 240
          },
          {
            "real_frame": 432,
            "sim_frame": 279
          },
          {
            "real_frame": 599,
            "sim_frame": 326
          }
        ]
      },
      "playback": {
        "startFrame": 0,
        "endFrameExclusive": 480
      }
    },
    {
      "id": "box",
      "name": "Box",
      "thumbnail": "assets/media/robot/real2sim2real/Carton_box_real/real-display-v9-poster.jpg",
      "simulation": {
        "src": "assets/media/robot/real2sim2real/Carton_box_real/simulation-aligned.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Carton_box_real/simulation.jpg"
      },
      "real": {
        "src": "assets/media/robot/real2sim2real/Carton_box_real/real-display-v9.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Carton_box_real/real-display-v9-poster.jpg"
      },
      "alignment": {
        "fps": 30,
        "frames": 495,
        "anchors": [
          {
            "real_frame": 0,
            "sim_frame": 0
          },
          {
            "real_frame": 78,
            "sim_frame": 21
          },
          {
            "real_frame": 138,
            "sim_frame": 69
          },
          {
            "real_frame": 210,
            "sim_frame": 141
          },
          {
            "real_frame": 291,
            "sim_frame": 171
          },
          {
            "real_frame": 360,
            "sim_frame": 219
          },
          {
            "real_frame": 494,
            "sim_frame": 264
          }
        ]
      },
      "playback": {
        "startFrame": 0,
        "endFrameExclusive": 375
      }
    },
    {
      "id": "stapler",
      "name": "Stapler",
      "thumbnail": "assets/media/robot/real2sim2real/Stapler_103301/real-display-v9-poster.jpg",
      "simulation": {
        "src": "assets/media/robot/real2sim2real/Stapler_103301/simulation-aligned.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Stapler_103301/simulation.jpg"
      },
      "real": {
        "src": "assets/media/robot/real2sim2real/Stapler_103301/real-display-v9.mp4",
        "type": "video",
        "poster": "assets/media/robot/real2sim2real/Stapler_103301/real-display-v9-poster.jpg"
      },
      "alignment": {
        "fps": 30,
        "frames": 606,
        "anchors": [
          {
            "real_frame": 0,
            "sim_frame": 0
          },
          {
            "real_frame": 75,
            "sim_frame": 21
          },
          {
            "real_frame": 171,
            "sim_frame": 78
          },
          {
            "real_frame": 264,
            "sim_frame": 144
          },
          {
            "real_frame": 354,
            "sim_frame": 231
          },
          {
            "real_frame": 447,
            "sim_frame": 273
          },
          {
            "real_frame": 605,
            "sim_frame": 319
          }
        ]
      },
      "playback": {
        "startFrame": 0,
        "endFrameExclusive": 465
      }
    }
  ],
  "simulation": {
    "objects": [
      {
        "name": "Dishwasher",
        "robot": "AC one",
        "media": {
          "src": "assets/media/robot/cross_embodiment/ac1/Dishwasher_12605/main_view.mp4",
          "type": "video",
          "poster": "assets/media/robot/cross_embodiment/ac1/Dishwasher_12605/main_view.jpg"
        }
      },
      {
        "name": "Faucet",
        "robot": "AC one",
        "media": {
          "src": "assets/media/robot/cross_embodiment/ac1/Faucet_811/main_view.mp4",
          "type": "video",
          "poster": "assets/media/robot/cross_embodiment/ac1/Faucet_811/main_view.jpg"
        }
      },
      {
        "name": "Storage furniture",
        "robot": "AC one",
        "media": {
          "src": "assets/media/robot/cross_embodiment/ac1/StorageFurniture_46045/main_view.mp4",
          "type": "video",
          "poster": "assets/media/robot/cross_embodiment/ac1/StorageFurniture_46045/main_view.jpg"
        }
      }
    ],
    "robots": [
      "AC one",
      "R1 Pro",
      "RM75"
    ],
    "sharedObjects": [
      {
        "name": "Dishwasher",
        "clips": [
          {
            "src": "assets/media/robot/cross_embodiment/ac1/Dishwasher_12605/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/ac1/Dishwasher_12605/main_view.jpg"
          },
          {
            "src": "assets/media/robot/cross_embodiment/r1pro/Dishwasher_12605/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/r1pro/Dishwasher_12605/main_view.jpg"
          },
          {
            "src": "assets/media/robot/cross_embodiment/rm75/Dishwasher_12605/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/rm75/Dishwasher_12605/main_view.jpg"
          }
        ]
      },
      {
        "name": "Faucet",
        "clips": [
          {
            "src": "assets/media/robot/cross_embodiment/ac1/Faucet_811/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/ac1/Faucet_811/main_view.jpg"
          },
          {
            "src": "assets/media/robot/cross_embodiment/r1pro/Faucet_811/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/r1pro/Faucet_811/main_view.jpg"
          },
          {
            "src": "assets/media/robot/cross_embodiment/rm75/Faucet_811/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/rm75/Faucet_811/main_view.jpg"
          }
        ]
      },
      {
        "name": "Storage furniture",
        "clips": [
          {
            "src": "assets/media/robot/cross_embodiment/ac1/StorageFurniture_46045/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/ac1/StorageFurniture_46045/main_view.jpg"
          },
          {
            "src": "assets/media/robot/cross_embodiment/r1pro/StorageFurniture_46045/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/r1pro/StorageFurniture_46045/main_view.jpg"
          },
          {
            "src": "assets/media/robot/cross_embodiment/rm75/StorageFurniture_46045/main_view.mp4",
            "type": "video",
            "poster": "assets/media/robot/cross_embodiment/rm75/StorageFurniture_46045/main_view.jpg"
          }
        ]
      }
    ]
  },
  "headers": [
    "Method",
    "PSNR|dB ↑",
    "F-score|% ↑",
    "CD|↓",
    "Surface Part|IoU (%) ↑",
    "Type F1|% ↑",
    "Parent F1|% ↑",
    "Axis error|rad ↓",
    "Origin|error ↓",
    "Range|error ↓"
  ],
  "generationGroups": [
    {
      "title": "Full test set",
      "rows": [
        [
          {
            "text": "PhysX-3D",
            "bold": false
          },
          {
            "text": "17.75",
            "bold": false
          },
          {
            "text": "88.45",
            "bold": false
          },
          {
            "text": "0.0254",
            "bold": false
          },
          {
            "text": "44.86",
            "bold": false
          },
          {
            "text": "38.58",
            "bold": false
          },
          {
            "text": "50.41",
            "bold": false
          },
          {
            "text": "0.7048",
            "bold": false
          },
          {
            "text": "0.3064",
            "bold": false
          },
          {
            "text": "0.1573",
            "bold": false
          }
        ],
        [
          {
            "text": "PhysX-Anything",
            "bold": false
          },
          {
            "text": "17.18",
            "bold": false
          },
          {
            "text": "77.52",
            "bold": false
          },
          {
            "text": "0.0438",
            "bold": false
          },
          {
            "text": "44.79",
            "bold": false
          },
          {
            "text": "60.00",
            "bold": false
          },
          {
            "text": "73.25",
            "bold": false
          },
          {
            "text": "0.3078",
            "bold": false
          },
          {
            "text": "0.1899",
            "bold": false
          },
          {
            "text": "0.1492",
            "bold": false
          }
        ],
        [
          {
            "text": "Articulate-Anything",
            "bold": false
          },
          {
            "text": "15.48",
            "bold": false
          },
          {
            "text": "67.18",
            "bold": false
          },
          {
            "text": "0.0607",
            "bold": false
          },
          {
            "text": "27.73",
            "bold": false
          },
          {
            "text": "54.26",
            "bold": false
          },
          {
            "text": "67.12",
            "bold": false
          },
          {
            "text": "0.4761",
            "bold": false
          },
          {
            "text": "0.2224",
            "bold": false
          },
          {
            "text": "0.1804",
            "bold": false
          }
        ],
        [
          {
            "text": "AffordArt (Ours)",
            "bold": false
          },
          {
            "text": "17.92",
            "bold": true
          },
          {
            "text": "89.21",
            "bold": true
          },
          {
            "text": "0.0251",
            "bold": true
          },
          {
            "text": "66.42",
            "bold": true
          },
          {
            "text": "84.40",
            "bold": true
          },
          {
            "text": "91.86",
            "bold": true
          },
          {
            "text": "0.2177",
            "bold": true
          },
          {
            "text": "0.1381",
            "bold": true
          },
          {
            "text": "0.0974",
            "bold": true
          }
        ]
      ]
    },
    {
      "title": "SINGAPO’s seven seen categories",
      "rows": [
        [
          {
            "text": "SINGAPO",
            "bold": false
          },
          {
            "text": "13.25",
            "bold": false
          },
          {
            "text": "70.26",
            "bold": false
          },
          {
            "text": "0.0509",
            "bold": false
          },
          {
            "text": "22.37",
            "bold": false
          },
          {
            "text": "72.06",
            "bold": false
          },
          {
            "text": "N/A",
            "bold": false
          },
          {
            "text": "0.5290",
            "bold": false
          },
          {
            "text": "0.2414",
            "bold": false
          },
          {
            "text": "0.1730",
            "bold": false
          }
        ],
        [
          {
            "text": "AffordArt (Ours)",
            "bold": false
          },
          {
            "text": "14.21",
            "bold": true
          },
          {
            "text": "90.54",
            "bold": true
          },
          {
            "text": "0.0201",
            "bold": true
          },
          {
            "text": "60.61",
            "bold": true
          },
          {
            "text": "85.51",
            "bold": true
          },
          {
            "text": "92.62",
            "bold": true
          },
          {
            "text": "0.2229",
            "bold": true
          },
          {
            "text": "0.2233",
            "bold": true
          },
          {
            "text": "0.1059",
            "bold": true
          }
        ]
      ]
    },
    {
      "title": "URDF-Anything+’s ten seen categories",
      "rows": [
        [
          {
            "text": "URDF-Anything+",
            "bold": false
          },
          {
            "text": "N/A",
            "bold": false
          },
          {
            "text": "63.88",
            "bold": false
          },
          {
            "text": "0.0654",
            "bold": false
          },
          {
            "text": "31.82",
            "bold": false
          },
          {
            "text": "52.30",
            "bold": false
          },
          {
            "text": "N/A",
            "bold": false
          },
          {
            "text": "0.3769",
            "bold": false
          },
          {
            "text": "0.2785",
            "bold": false
          },
          {
            "text": "0.1572",
            "bold": false
          }
        ],
        [
          {
            "text": "AffordArt (Ours)",
            "bold": false
          },
          {
            "text": "16.22",
            "bold": true
          },
          {
            "text": "83.27",
            "bold": true
          },
          {
            "text": "0.0362",
            "bold": true
          },
          {
            "text": "66.75",
            "bold": true
          },
          {
            "text": "85.97",
            "bold": true
          },
          {
            "text": "84.59",
            "bold": true
          },
          {
            "text": "0.1200",
            "bold": true
          },
          {
            "text": "0.1604",
            "bold": true
          },
          {
            "text": "0.1058",
            "bold": true
          }
        ]
      ]
    }
  ],
  "ablationRows": [
    [
      {
        "text": "×",
        "bold": false
      },
      {
        "text": "×",
        "bold": false
      },
      {
        "text": "17.94",
        "bold": false
      },
      {
        "text": "89.45",
        "bold": false
      },
      {
        "text": "0.0236",
        "bold": false
      },
      {
        "text": "58.16",
        "bold": false
      },
      {
        "text": "65.09",
        "bold": false
      },
      {
        "text": "85.38",
        "bold": false
      },
      {
        "text": "0.2449",
        "bold": false
      },
      {
        "text": "0.1653",
        "bold": false
      },
      {
        "text": "0.1027",
        "bold": false
      }
    ],
    [
      {
        "text": "×",
        "bold": false
      },
      {
        "text": "✓",
        "bold": false
      },
      {
        "text": "17.95",
        "bold": true
      },
      {
        "text": "89.50",
        "bold": true
      },
      {
        "text": "0.0235",
        "bold": true
      },
      {
        "text": "56.50",
        "bold": false
      },
      {
        "text": "70.20",
        "bold": false
      },
      {
        "text": "87.13",
        "bold": false
      },
      {
        "text": "0.3592",
        "bold": false
      },
      {
        "text": "0.1666",
        "bold": false
      },
      {
        "text": "0.0926",
        "bold": true
      }
    ],
    [
      {
        "text": "✓",
        "bold": false
      },
      {
        "text": "×",
        "bold": false
      },
      {
        "text": "17.90",
        "bold": false
      },
      {
        "text": "89.24",
        "bold": false
      },
      {
        "text": "0.0244",
        "bold": false
      },
      {
        "text": "63.99",
        "bold": false
      },
      {
        "text": "83.87",
        "bold": false
      },
      {
        "text": "86.94",
        "bold": false
      },
      {
        "text": "0.2496",
        "bold": false
      },
      {
        "text": "0.1361",
        "bold": true
      },
      {
        "text": "0.0942",
        "bold": false
      }
    ],
    [
      {
        "text": "✓",
        "bold": false
      },
      {
        "text": "✓",
        "bold": false
      },
      {
        "text": "17.92",
        "bold": false
      },
      {
        "text": "89.21",
        "bold": false
      },
      {
        "text": "0.0251",
        "bold": false
      },
      {
        "text": "66.42",
        "bold": true
      },
      {
        "text": "84.40",
        "bold": true
      },
      {
        "text": "91.86",
        "bold": true
      },
      {
        "text": "0.2177",
        "bold": true
      },
      {
        "text": "0.1381",
        "bold": false
      },
      {
        "text": "0.0974",
        "bold": false
      }
    ]
  ],
  "interactionRows": [
    [
      {
        "text": "Part-level",
        "bold": false
      },
      {
        "text": "55.33",
        "bold": false
      },
      {
        "text": "127.55",
        "bold": false
      },
      {
        "text": "67.66",
        "bold": false
      }
    ],
    [
      {
        "text": "Manual",
        "bold": false
      },
      {
        "text": "78.49",
        "bold": true
      },
      {
        "text": "4.72",
        "bold": false
      },
      {
        "text": "63.54",
        "bold": false
      }
    ],
    [
      {
        "text": "AffordArt (Ours)",
        "bold": false
      },
      {
        "text": "73.76",
        "bold": false
      },
      {
        "text": "128.28",
        "bold": true
      },
      {
        "text": "73.99",
        "bold": true
      }
    ]
  ],
  "affiliations": [
    {
      "id": 1,
      "name": "Harbin Institute of Technology",
      "logo": "assets/institutions/hit.webp",
      "url": null
    },
    {
      "id": 2,
      "name": "Zhejiang University",
      "logo": "assets/institutions/zhejiang-university.svg",
      "url": null
    },
    {
      "id": 3,
      "name": "Fudan University",
      "logo": "assets/institutions/fudan-colour-emblems.png",
      "logoClass": "fudan-emblem",
      "url": null
    },
    {
      "id": 4,
      "name": "Institute of Artificial Intelligence (TeleAI), China Telecom",
      "logo": "assets/institutions/teleai.webp",
      "url": null
    }
  ],
  "authorNotes": [
    "* Corresponding authors"
  ]
};
