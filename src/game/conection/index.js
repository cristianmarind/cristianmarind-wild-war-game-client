import { EventBus } from '@/event-bus.js';
import store from '@/store'
import router from '@/router'
import io from 'socket.io-client';

let socket

export default {
    startConnection(){
        console.log("startConnection");
        socket = io(`http://${store.getters.host}`, {
            query: `playerId=${store.getters.playerId}`
        })
        
        socket.on('reseat', () => {
            alert('El username ya esta en uso')
            router.push({
                path: '/'
            })
        });
        
        socket.on('initialEvent', (data) => {
            EventBus.$emit('initialEvent', data);

            socket.on(`newPlayer-server-${data.serverId}`, (data) => {
                EventBus.$emit('newPlayer', data);
            });
            
            socket.on(`playerDisconnect-server-${data.serverId}`, (data) => {
                EventBus.$emit('playerDisconnect', data);
            });

            socket.on(`refreshPositionPlayer-server-${data.serverId}`, (data) => {
                EventBus.$emit('refreshPositionPlayer', data);
            });

            socket.on(`mapUpdate-server-${data.serverId}`, (data) => {
                EventBus.$emit('mapUpdate', data);
            });
        });
    },
    emitMovePlayerToTheLeft(playerId, serverId){
        socket.emit(`emitMovePlayerToTheLeft-server-${serverId}`, playerId);
    },
    emitMovePlayerToTheRight(playerId, serverId){
        socket.emit(`emitMovePlayerToTheRight-server-${serverId}`, playerId);
    },
    emitMovePlayerToUp(playerId, serverId){
        socket.emit(`emitMovePlayerToUp-server-${serverId}`, playerId);
    },
    emitStopPlayerToTheLeft(playerId, serverId){
        socket.emit(`emitStopPlayerToTheLeft-server-${serverId}`, playerId);
    },
    emitStopPlayerToTheRight(playerId, serverId){
        socket.emit(`emitStopPlayerToTheRight-server-${serverId}`, playerId);
    },
    emitStopPlayerToUp(playerId, serverId){
        socket.emit(`emitStopPlayerToUp-server-${serverId}`, playerId);
    },
    emitMyPosition(playerId, serverId, posX, posY){
        socket.emit(`emitMyPosition-server-${serverId}`, {
            playerId,
            posX,
            posY
        });
    },
    emitMapAddTile(serverId, gx, gy){
        socket.emit(`mapAddTile-server-${serverId}`, { gx, gy });
    },
    emitMapRemoveTile(serverId, gx, gy){
        socket.emit(`mapRemoveTile-server-${serverId}`, { gx, gy });
    },
    selectServer(){
        console.log(store.getters.serverId);
        socket.emit(`conectToServer`, store.getters.serverId);
    }
}