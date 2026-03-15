import Button from '@/components/Button/Button'
import DataView from '@/components/DataView/DataView'
import { useFetchTodos } from '@/hooks/useFetchTodos'
import '@/App.css'

function App() {
  const { data, hasFetched, loading, error, disabled, trigger } = useFetchTodos()

  return (
    <main>
      <h1>Get ideas on what to do</h1>

      <section>
        {/* Hidden heading, available for screen readers but not visible to the user. This is to maintain correct semantic structure */}
        <h2 className="sr-only">Generate Ideas</h2>
        <Button onClick={trigger} disabled={disabled} loading={loading} loadingLabel="Loading fun ideas...">
          Generate fun ideas
        </Button>
      </section>

      {/* Using aria-live and aria-busy to provide feedback to the user while the todos are being fetched */}
      {/* If the todos have been fetched we use the ideas-section class which has a min-height of 22rem, otherwise use the ideas-section empty class which has a min-height of 0. This is to avoid CLS */}
      <section className={hasFetched ? 'ideas-section' : 'ideas-section empty'} aria-live="polite" aria-busy={loading} aria-labelledby="ideas-heading">
        {/* Hidden heading, available for screen readers but not visible to the user. This is to maintain correct semantic structure */}
        <h2 id="ideas-heading" className="sr-only">Ideas List</h2>
        <DataView
          items={data}
          loading={loading}
          error={error}
          hasFetched={hasFetched}
          loadingMessage="Loading fun ideas..."
          emptyMessage="No fun ideas available."
          renderItem={(item) => item.todo}
          keyExtractor={(item) => item.id}
        />
      </section>
    </main>
  )
}

export default App;