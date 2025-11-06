import { createApp } from "vue";

createApp({
  data() {
    return {
      message: "Hello from vuejs",
      count: 0,
    };
  },
  methods: {
    increment() {
      // increment the value of count by 1
      this.count += 1;
    },
  },
}).mount("#results");
