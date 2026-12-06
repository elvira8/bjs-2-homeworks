class AlarmClock {
    constructor () {
        this.alarmCollection = [];
        this.intervalId = null;
    }
    addClock (time, callback) {
        if (!time || !callback) {
            throw new Error('Отсутствуют обязательные аргументы')
        }
        if (this.alarmCollection.find(time1 => time1.time === time)) {
            console.warn('Уже присутствует звонок на это же время');
            // return;
        }
        this.alarmCollection.push({callback: callback, time: time, canCall: true})

    }
    removeClock (time) {
        const filterCollection = this.alarmCollection.filter(time1 => time1.time !== time);
        this.alarmCollection = filterCollection;
    }
    getCurrentFormattedTime () {
        const now = new Date(); 
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const nowTime = `${hours}:${minutes}`;
        return nowTime;
    }
    start () {
        if (this.intervalId) {
            return;
        }
        this.intervalId = setInterval (() => {
            this.alarmCollection.forEach((alarm) => {
                if (alarm.time === this.getCurrentFormattedTime() && alarm.canCall === true) {
                    alarm.canCall = false;
                    alarm.callback();
                }
            }) 
        }, 1000)
    }
    stop () {
        clearInterval(this.intervalId);
        this.intervalId = null;
    }
    resetAllCalls () {
        this.alarmCollection.forEach((alarm) => {
            alarm.canCall = true;
        })
    }
    clearAlarms () {
        this.stop();
        this.alarmCollection = [];
    }
}