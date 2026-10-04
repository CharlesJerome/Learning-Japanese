'use strict';
(() => {
  // A practice turn and a source card are different: review turns share a saved
  // lesson:index key, but each position counts once toward this session's goal.
  class PracticeSession {
    constructor(lessonId, cardCount, startIndex = 0) {
      this.length = 15;
      this.reset(lessonId, cardCount, startIndex);
    }
    reset(lessonId, cardCount, startIndex = 0) {
      if (typeof lessonId !== 'string' || !lessonId || !Number.isInteger(cardCount) || cardCount < 1 || !Number.isInteger(startIndex) || startIndex < 0 || startIndex >= cardCount) {
        throw new Error('Choose a valid lesson and source card.');
      }
      this.lessonId = lessonId;
      this.cardCount = cardCount;
      this.startIndex = startIndex;
      this.index = 0;
      this.completed = new Set();
    }
    get sourceIndex() { return (this.startIndex + this.index) % this.cardCount; }
    get key() { return `${this.lessonId}:${this.sourceIndex}`; }
    get isReview() { return this.index >= this.cardCount; }
    get done() { return this.completed.has(this.index); }
    complete() {
      const firstTime = !this.done;
      this.completed.add(this.index);
      return firstTime;
    }
    move(step) {
      if (step !== -1 && step !== 1) throw new Error('Move one practice card at a time.');
      if (step === 1 && this.index === this.length - 1) {
        // Start again is a fresh session, including for a lesson resumed from history.
        this.reset(this.lessonId, this.cardCount, this.startIndex);
      } else {
        this.index = Math.max(0, this.index + step);
      }
    }
  }
  window.NihongoPracticeSession = PracticeSession;
  class CardQueue {
    constructor(keys, title, origin, completedKeys = []) {
      this.keys = [...new Set(keys)];
      if (!this.keys.length) throw new Error('Choose at least one practice card.');
      this.queueTitle = title; this.queueOrigin = origin;
      this.length = this.keys.length;
      const known = new Set(completedKeys);
      this.completed = new Set(this.keys.flatMap((key, i) => known.has(key) ? [i] : []));
      const next = this.keys.findIndex(key => !known.has(key));
      this.index = next < 0 ? 0 : next;
    }
    get key() { return this.keys[this.index]; }
    get lessonId() { return this.key.slice(0, this.key.lastIndexOf(':')); }
    get sourceIndex() { return Number(this.key.slice(this.key.lastIndexOf(':') + 1)); }
    get isReview() { return false; }
    get done() { return this.completed.has(this.index); }
    complete() { const fresh = !this.done; this.completed.add(this.index); return fresh; }
    move(step) { this.index = Math.max(0, Math.min(this.length - 1, this.index + step)); }
  }
  window.NihongoCardQueue = CardQueue;
})();
