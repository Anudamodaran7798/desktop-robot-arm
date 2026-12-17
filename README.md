# Desktop Robot Arm

A desktop manipulator in development with custom printed links, Feetech servos and a simulation model.

**Interactive arm + kinematics** · JavaScript · Python

[Project gallery](https://anu-kumarakurup-robotics.mortyyy.chatgpt.site/#project-arm) · [Project brief (PDF)](https://anu-kumarakurup-robotics.mortyyy.chatgpt.site/files/desktop-robot-arm.pdf)

<img src="preview.jpg" width="640" alt="Planar linkage concept">

The desktop arm is an independent build in progress with custom 3D-printed parts and Feetech servos. This repository contains the interactive **concept drawing** from my portfolio and a companion calculation for its planar linkage. The drawing uses illustrative proportions. The physical CAD, servo calibration, and MuJoCo model are separate work.

## Move the arm

Open `index.html` in a browser alongside `arm.js`. No web server or package installation is required. Drag the slider to move through the trajectory and read the gripper position in drawing units.

## Check a pose

Run `python3 kinematics.py` with Python 3.9 or newer. Match any printed phase to the slider. Both versions should report the same x and z coordinates to one decimal place.

The browser drawing uses absolute link inclinations. The Python function `forward` expects angles measured relative to each preceding link. If the three absolute angles are a, b and c, the joint inputs are a, b − a and c − b. The cumulative sum recovers each link inclination before projecting its length onto x and z.

The drawing changes its viewing angle slightly during the sweep. The reported positions stay in the plane of the links and exclude the camera projection.
