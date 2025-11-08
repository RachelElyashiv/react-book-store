// src/redux/messageSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MessageState, MessageType } from '../../types'; // ⭐️ וודא ש-MessageState ו-MessageType מיובאים!

interface MessageSliceState {
  currentMessage: MessageState | null;
}

const initialState: MessageSliceState = {
  currentMessage: null, // אין הודעה בתחילה
};

const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    setMessage: (state, action: PayloadAction<{ type: MessageType; text: string }>) => {
      state.currentMessage = action.payload; // הגדר הודעה חדשה
    },
    clearMessage: (state) => {
      state.currentMessage = null; // נקה את ההודעה
    },
  },
});

export const { setMessage, clearMessage } = messageSlice.actions;
export default messageSlice.reducer;