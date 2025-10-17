// ===== MODULE PATTERN =====
const DashboardModule = (() => {
    const speedDisplay = document.getElementById('speedDisplay');
    const fuelDisplay = document.getElementById('fuelDisplay');
    const statusDisplay = document.getElementById('engineStatus');
  
    return {
      updateSpeed(speed) {
        speedDisplay.textContent = speed;
      },
      updateFuel(fuel) {
        fuelDisplay.textContent = fuel;
      },
      updateStatus(isOn) {
        statusDisplay.textContent = isOn ? "On" : "Off";
        statusDisplay.style.color = isOn ? "lightgreen" : "red";
      }
    };
  })();
  
  // ===== FACTORY PATTERN =====
  const VehicleFactory = (type) => {
    const base = {
      type,
      speed: 0,
      fuel: 100,
      engineOn: false
    };
  
    return {
      ...base,
      start() {
        this.engineOn = true;
      },
      stop() {
        this.engineOn = false;
        this.speed = 0;
      },
      accelerate() {
        if (this.engineOn && this.fuel > 0) {
          this.speed += 10;
          this.fuel -= 5;
        }
      },
      brake() {
        if (this.speed > 0) {
          this.speed -= 10;
        }
      }
    };
  };
  
  // ===== OBSERVER PATTERN =====
  const VehicleObserver = (() => {
    const observers = [];
    return {
      subscribe(fn) {
        observers.push(fn);
      },
      notify(vehicle) {
        observers.forEach(fn => fn(vehicle));
      }
    };
  })();
  
  // ===== COMPOSITION: DATA CALCULATION =====
  const vehicle = VehicleFactory("Car");
  VehicleObserver.subscribe((v) => {
    DashboardModule.updateSpeed(v.speed);
    DashboardModule.updateFuel(v.fuel);
    DashboardModule.updateStatus(v.engineOn);
  });
  
  // ===== EVENTS =====
  document.getElementById('startBtn').addEventListener('click', () => {
    vehicle.start();
    VehicleObserver.notify(vehicle);
  });
  
  document.getElementById('stopBtn').addEventListener('click', () => {
    vehicle.stop();
    VehicleObserver.notify(vehicle);
  });
  
  document.getElementById('accelerateBtn').addEventListener('click', () => {
    vehicle.accelerate();
    VehicleObserver.notify(vehicle);
  });
  
  document.getElementById('brakeBtn').addEventListener('click', () => {
    vehicle.brake();
    VehicleObserver.notify(vehicle);
  });
  