import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';


const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);


const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(8, 6, 10);
camera.lookAt(0, 0, 0);


const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);


const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.target.set(0, 0, 0);
controls.maxPolarAngle = Math.PI / 2;



const ambientLight = new THREE.AmbientLight(0x404060);
scene.add(ambientLight);


const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 7);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
scene.add(dirLight);


const fillLight = new THREE.DirectionalLight(0x4488ff, 0.3);
fillLight.position.set(-5, 0, 5);
scene.add(fillLight);


const bottomLight = new THREE.PointLight(0xff4488, 0.2);
bottomLight.position.set(0, -3, 0);
scene.add(bottomLight);


const groundGeometry = new THREE.PlaneGeometry(20, 20);
const groundMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x2a2a4a, 
    roughness: 0.7,
    metalness: 0.1
});
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -1.5;
ground.receiveShadow = true;
scene.add(ground);


const gridHelper = new THREE.GridHelper(20, 20, 0x4444aa, 0x333366);
gridHelper.position.y = -1.4;
scene.add(gridHelper);


console.log('🟦 Создаем игрока...');


const cubeSize = 1.2;
const geometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);


const materials = [
    new THREE.MeshStandardMaterial({ color: 0xff4444, roughness: 0.3, metalness: 0.2 }), // право
    new THREE.MeshStandardMaterial({ color: 0x44ff44, roughness: 0.3, metalness: 0.2 }), // лево
    new THREE.MeshStandardMaterial({ color: 0x4444ff, roughness: 0.3, metalness: 0.2 }), // верх
    new THREE.MeshStandardMaterial({ color: 0xffff44, roughness: 0.3, metalness: 0.2 }), // низ
    new THREE.MeshStandardMaterial({ color: 0xff44ff, roughness: 0.3, metalness: 0.2 }), // перед
    new THREE.MeshStandardMaterial({ color: 0x44ffff, roughness: 0.3, metalness: 0.2 })  // зад
];

const player = new THREE.Mesh(geometry, materials);
player.castShadow = true;
player.receiveShadow = true;
player.position.set(0, 0, 0);
scene.add(player);


const edges = new THREE.EdgesGeometry(geometry);
const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 });
const wireframe = new THREE.LineSegments(edges, lineMaterial);
player.add(wireframe);

console.log('✅ Игрок создан!');


console.log('🪙 Создаем монетки...');

const coins = [];
let score = 0;
const totalCoins = 12;


function createCoin(position) {
    
    const coinGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.15, 16);
    const coinMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        roughness: 0.2,
        metalness: 0.9,
        emissive: 0xffaa00,
        emissiveIntensity: 0.1
    });
    const coin = new THREE.Mesh(coinGeometry, coinMaterial);
    coin.position.copy(position);
    coin.position.y = 0;
    coin.castShadow = true;
    coin.receiveShadow = true;
   
    coin.rotation.x = Math.PI / 2;
    
    
    const rimGeometry = new THREE.TorusGeometry(0.4, 0.05, 8, 16);
    const rimMaterial = new THREE.MeshStandardMaterial({
        color: 0xccaa00,
        roughness: 0.3,
        metalness: 0.8
    });
    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.rotation.x = Math.PI / 2;
    coin.add(rim);
    
    
    coin.userData = {
        rotationSpeed: 0.02 + Math.random() * 0.03,
        floatPhase: Math.random() * Math.PI * 2
    };
    
    scene.add(coin);
    coins.push(coin);
    return coin;
}


function spawnCoins() {
    const range = 7;
    for (let i = 0; i < totalCoins; i++) {
        let position;
        let attempts = 0;
        do {
            const x = (Math.random() - 0.5) * range * 2;
            const z = (Math.random() - 0.5) * range * 2;
            position = new THREE.Vector3(x, 0, z);
            attempts++;
        } while (
            (position.distanceTo(new THREE.Vector3(0, 0, 0)) < 2) && 
            attempts < 50
        );
        createCoin(position);
    }
}

spawnCoins();
console.log(`✅ ${totalCoins} монеток создано!`);


function createTree(x, z) {
    const group = new THREE.Group();
    
  
    const trunkGeo = new THREE.CylinderGeometry(0.15, 0.2, 0.6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8B6914, roughness: 0.8 });
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = -1.2;
    group.add(trunk);
    
    
    const crownGeo = new THREE.SphereGeometry(0.5, 8, 8);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x2d8a4e, roughness: 0.8 });
    const crown = new THREE.Mesh(crownGeo, crownMat);
    crown.position.y = -0.7;
    crown.scale.y = 0.8;
    group.add(crown);
    
    group.position.set(x, 0, z);
    scene.add(group);
}


const treePositions = [
    [-6, -6], [6, -6], [-6, 6], [6, 6],
    [-8, 0], [8, 0], [0, -8], [0, 8]
];
treePositions.forEach(pos => createTree(pos[0], pos[1]));


const ui = document.createElement('div');
ui.style.cssText = `
    position: absolute;
    top: 30px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    z-index: 10;
    pointer-events: none;
`;
document.body.appendChild(ui);


const scoreElement = document.createElement('div');
scoreElement.style.cssText = `
    font-size: 48px;
    font-weight: bold;
    color: #ffd700;
    text-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
    background: rgba(0, 0, 0, 0.6);
    padding: 10px 30px;
    border-radius: 16px;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 215, 0, 0.2);
`;
scoreElement.textContent = '💰 0';
ui.appendChild(scoreElement);


const messageElement = document.createElement('div');
messageElement.style.cssText = `
    margin-top: 15px;
    font-size: 22px;
    color: #88ddff;
    background: rgba(0, 0, 0, 0.5);
    padding: 8px 24px;
    border-radius: 12px;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(136, 221, 255, 0.15);
    transition: all 0.3s;
`;
messageElement.textContent = 'Собери все монетки!';
ui.appendChild(messageElement);


const hint = document.createElement('div');
hint.style.cssText = `
    position: absolute;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    color: rgba(255, 255, 255, 0.5);
    font-size: 14px;
    background: rgba(0, 0, 0, 0.4);
    padding: 10px 20px;
    border-radius: 10px;
    backdrop-filter: blur(5px);
    border: 1px solid rgba(255, 255, 255, 0.05);
    z-index: 10;
`;
hint.innerHTML = '<span style="color:#88ddff;font-weight:bold;">W A S D</span> — движение &nbsp;|&nbsp; <span style="color:#88ddff;font-weight:bold;">🖱</span> — вращение камеры';
document.body.appendChild(hint);

function updateUI() {
    scoreElement.textContent = `💰 ${score}`;
    if (score === totalCoins) {
        messageElement.textContent = '🎉 ПОБЕДА! Все монеты собраны!';
        messageElement.style.cssText += 'color:#ffd700;border-color:#ffd700;background:rgba(255,215,0,0.15);';
    } else {
        messageElement.textContent = `Осталось: ${totalCoins - score}`;
        messageElement.style.cssText = messageElement.style.cssText.replace(/color:[^;]+;/, 'color:#88ddff;');
    }
}


const keys = { w: false, a: false, s: false, d: false };

document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key in keys) {
        keys[key] = true;
        e.preventDefault();
    }
});

document.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    if (key in keys) {
        keys[key] = false;
        e.preventDefault();
    }
});


const moveSpeed = 0.12;
const boundary = 8.5;
let time = 0;

function animate() {
    time += 0.01;
    
   
    let dx = 0;
    let dz = 0;
    
    if (keys.w) dz -= moveSpeed;
    if (keys.s) dz += moveSpeed;
    if (keys.a) dx -= moveSpeed;
    if (keys.d) dx += moveSpeed;
    
    
    if (dx !== 0 && dz !== 0) {
        dx *= 0.707;
        dz *= 0.707;
    }
    
   
    let newX = player.position.x + dx;
    let newZ = player.position.z + dz;
    newX = Math.max(-boundary, Math.min(boundary, newX));
    newZ = Math.max(-boundary, Math.min(boundary, newZ));
    player.position.x = newX;
    player.position.z = newZ;
    
    
    if (dx !== 0 || dz !== 0) {
        const targetAngle = Math.atan2(dx, dz);
        let diff = targetAngle - player.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.rotation.y += diff * 0.1;
        
        
        player.position.y = Math.sin(time * 8) * 0.08;
    } else {
        player.position.y += (0 - player.position.y) * 0.05;
    }
    
    
    for (const coin of coins) {
        coin.rotation.z += coin.userData.rotationSpeed;
        coin.position.y = Math.sin(time * 2 + coin.userData.floatPhase) * 0.2;
    }
    
    
    if (score < totalCoins) {
        const collectRadius = 0.8;
        for (let i = coins.length - 1; i >= 0; i--) {
            const coin = coins[i];
            const dist = player.position.distanceTo(coin.position);
            if (dist < collectRadius) {
                scene.remove(coin);
                coins.splice(i, 1);
                score++;
                updateUI();
                
               
                player.material = new THREE.MeshStandardMaterial({ 
                    color: 0xffd700, 
                    emissive: 0xffd700, 
                    emissiveIntensity: 0.5 
                });
                setTimeout(() => {
                    player.material = new THREE.MeshStandardMaterial({ color: 0x44ff44 });
                }, 200);
                
                if (score === totalCoins) {
                    console.log('🎉 ПОБЕДА!');
                }
                break;
            }
        }
    }
    
    
    controls.update();
    
    
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}


window.addEventListener('resize', () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});


updateUI();
console.log('🎮 Игра запущена!');
console.log('🕹️ Управление: WASD - движение');
console.log('💰 Всего монет:', totalCoins);
animate();
