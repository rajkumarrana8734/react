
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users = [
    {
      no:1,
      img: 'https://plus.unsplash.com/premium_photo-1682436594687-922216809102?w=500&auto=format&fit=crop&q=60',
      intro: 'Prime customers, that have access to bank credit and are satisfied with the current product',
      tag: 'Satisfied'
    },
    {
      no:2,
      img: 'https://images.unsplash.com/photo-1771244702701-6c9edac63255?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Prime customers, that have access to bank credit and are not satisfied with the current product',
      tag: 'Underserved'
    },
    {
      no:3,
      img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credit',
      tag: 'Underbanked'
    },
    {
      no:4,
      img: 'https://images.unsplash.com/photo-1614786269829-d24616faf56d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credit',
      tag: 'Underbanked'
    },
    {
      no:5,
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credit',
      tag: 'Underbanked'
    }
  ]
  return (
    <div>
      <Section1  users={users}/>
      <Section2 />
    </div>
  )
}

export default App


 
