export const useTaskStore = defineStore('tasks', {
    state: () => ({
      tasks: []
    }),
    actions: {
      async fetchTasks() {
        const { $apollo } = useNuxtApp()
        const res = await $apollo.query({
          query: gql`
            query {
              tasks {
                id
                title
                completed
              }
            }
          `
        })
        this.tasks = res.data.tasks
      }
    }
  })
  