import React, { useState, useEffect } from 'react';
import { Car, Navigation, MapPin, Clock, Users } from 'lucide-react';

const SmartParkingApp = () => {
  // 停车位状态：0=空闲(绿色), 1=占用(红色)
  const [parkingSpots, setParkingSpots] = useState([
    { id: 1, status: 0, x: 100, y: 150 },
    { id: 2, status: 1, x: 200, y: 150 },
    { id: 3, status: 0, x: 300, y: 150 },
    { id: 4, status: 1, x: 100, y: 250 },
    { id: 5, status: 0, x: 200, y: 250 },
    { id: 6, status: 0, x: 300, y: 250 }
  ]);

  // 路线引导状态
  const [showRoute, setShowRoute] = useState(false);
  const [targetSpot, setTargetSpot] = useState(null);
  const [routePath, setRoutePath] = useState([]);

  // 预定义的路线路径（从入口到各个停车位）
  const predefinedRoutes = {
    1: [{ x: 50, y: 350 }, { x: 50, y: 150 }, { x: 100, y: 150 }],
    2: [{ x: 50, y: 350 }, { x: 50, y: 150 }, { x: 200, y: 150 }],
    3: [{ x: 50, y: 350 }, { x: 50, y: 150 }, { x: 300, y: 150 }],
    4: [{ x: 50, y: 350 }, { x: 50, y: 250 }, { x: 100, y: 250 }],
    5: [{ x: 50, y: 350 }, { x: 50, y: 250 }, { x: 200, y: 250 }],
    6: [{ x: 50, y: 350 }, { x: 50, y: 250 }, { x: 300, y: 250 }]
  };

  // 模拟硬件实时数据更新
  useEffect(() => {
    const interval = setInterval(() => {
      // 模拟随机状态变化
      if (Math.random() < 0.1) { // 10% 概率发生变化
        setParkingSpots(prev => {
          const newSpots = [...prev];
          const randomIndex = Math.floor(Math.random() * newSpots.length);
          newSpots[randomIndex].status = newSpots[randomIndex].status === 0 ? 1 : 0;
          
          // 如果正在引导的停车位被占用，清除路线
          if (targetSpot && newSpots[randomIndex].id === targetSpot.id && newSpots[randomIndex].status === 1) {
            setShowRoute(false);
            setTargetSpot(null);
            setRoutePath([]);
          }
          
          return newSpots;
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [targetSpot]);

  // 获取可用停车位数量
  const availableSpots = parkingSpots.filter(spot => spot.status === 0).length;
  const occupiedSpots = parkingSpots.filter(spot => spot.status === 1).length;

  // 开始路线引导
  const startNavigation = () => {
    const availableSpot = parkingSpots.find(spot => spot.status === 0);
    if (availableSpot) {
      setTargetSpot(availableSpot);
      setRoutePath(predefinedRoutes[availableSpot.id]);
      setShowRoute(true);
    } else {
      alert('暂无可用停车位！');
    }
  };

  // 停止路线引导
  const stopNavigation = () => {
    setShowRoute(false);
    setTargetSpot(null);
    setRoutePath([]);
  };

  // 模拟停车完成
  const simulateParking = () => {
    if (targetSpot) {
      setParkingSpots(prev => 
        prev.map(spot => 
          spot.id === targetSpot.id ? { ...spot, status: 1 } : spot
        )
      );
      stopNavigation();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {/* 标题栏 */}
        <div className="bg-blue-600 text-white p-4">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Car className="w-6 h-6" />
            智能停车场
          </h1>
          <p className="text-blue-100 text-sm">实时停车位监控系统</p>
        </div>

        {/* 状态统计 */}
        <div className="p-4 bg-gray-50 border-b">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-green-600">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-sm">可用: {availableSpots}</span>
            </div>
            <div className="flex items-center gap-2 text-red-600">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-sm">占用: {occupiedSpots}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Users className="w-4 h-4" />
              <span className="text-sm">总计: 6</span>
            </div>
          </div>
        </div>

        {/* 停车场平面图 */}
        <div className="p-4">
          <div className="relative bg-gray-200 rounded-lg" style={{ height: '400px' }}>
            <svg width="100%" height="100%" viewBox="0 0 400 400">
              {/* 停车场边界 */}
              <rect x="20" y="20" width="360" height="360" 
                    fill="none" stroke="#666" strokeWidth="2" rx="10"/>
              
              {/* 入口标识 */}
              <rect x="40" y="340" width="20" height="40" 
                    fill="#4ade80" stroke="#22c55e" strokeWidth="2"/>
              <text x="50" y="365" textAnchor="middle" fontSize="12" fill="white">入口</text>
              
              {/* 主干道 */}
              <line x1="50" y1="340" x2="50" y2="100" stroke="#666" strokeWidth="4"/>
              <line x1="50" y1="200" x2="350" y2="200" stroke="#666" strokeWidth="2"/>
              
              {/* 停车位 */}
              {parkingSpots.map(spot => (
                <g key={spot.id}>
                  <rect 
                    x={spot.x - 20} 
                    y={spot.y - 15} 
                    width="40" 
                    height="30"
                    fill={spot.status === 0 ? '#22c55e' : '#ef4444'}
                    stroke={targetSpot && targetSpot.id === spot.id ? '#fbbf24' : '#666'}
                    strokeWidth={targetSpot && targetSpot.id === spot.id ? "3" : "1"}
                    rx="3"
                  />
                  <text 
                    x={spot.x} 
                    y={spot.y + 3} 
                    textAnchor="middle" 
                    fontSize="12" 
                    fill="white"
                    fontWeight="bold"
                  >
                    {spot.id}
                  </text>
                  {/* 车辆图标 */}
                  {spot.status === 1 && (
                    <rect x={spot.x - 15} y={spot.y - 10} width="30" height="20" 
                          fill="#333" rx="2" opacity="0.8"/>
                  )}
                </g>
              ))}
              
              {/* 路线显示 */}
              {showRoute && routePath.length > 0 && (
                <g>
                  <polyline
                    points={routePath.map(point => `${point.x},${point.y}`).join(' ')}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="4"
                    strokeDasharray="8,4"
                    className="animate-pulse"
                  />
                  {/* 起点标记 */}
                  <circle cx="50" cy="350" r="6" fill="#22c55e" stroke="white" strokeWidth="2"/>
                  {/* 终点标记 */}
                  {targetSpot && (
                    <circle cx={targetSpot.x} cy={targetSpot.y} r="8" fill="#fbbf24" 
                            stroke="white" strokeWidth="2" className="animate-ping"/>
                  )}
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* 控制按钮 */}
        <div className="p-4 border-t bg-gray-50">
          {!showRoute ? (
            <button 
              onClick={startNavigation}
              disabled={availableSpots === 0}
              className={`w-full py-3 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
                availableSpots === 0 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <Navigation className="w-5 h-5" />
              开始导航
            </button>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 text-blue-600 bg-blue-50 py-2 px-4 rounded-lg">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">正在导航至停车位 {targetSpot?.id}</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={stopNavigation}
                  className="flex-1 py-2 px-4 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium"
                >
                  取消导航
                </button>
                <button 
                  onClick={simulateParking}
                  className="flex-1 py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium"
                >
                  模拟停车
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 实时状态提示 */}
        <div className="p-4 bg-blue-50 border-t">
          <div className="flex items-center gap-2 text-blue-700">
            <Clock className="w-4 h-4" />
            <span className="text-sm">系统正在实时监控停车位状态</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartParkingApp;