import { Link } from 'react-router';

export default function Header() {
  return (
    <div className='w-full'>
      <div className='max-w-5xl w-full mx-auto flex items-center gap-8 p-4'>
        <div className='flex-1 flex items-center gap-16'>
          <img src="/images/blue-sky.png" alt="logo" className='w-10 h-10 rounded-full' />
          <div className='flex items-center gap-8'>
            <Link to="/" className='hover:text-primary'>Home</Link>
            <Link to="/login" className='hover:text-primary'>Login</Link>
          </div>
        </div>
        <div className='flex justify-end'>
          {/* <ConnectWalletButton /> */}
        </div>
      </div>
    </div>
  )
}