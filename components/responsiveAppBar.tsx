import * as React from 'react';
import Image from 'next/image'
import Link from 'next/link';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import colors from '../styles/theme/colors';
import fontColor from '../styles/theme/fontColor';
import * as Unicons from '@iconscout/react-unicons';
import { useRouter } from 'next/router';
import { useState } from 'react';
// import { UisHome } from '@iconscout/react-unicons-solid'

const drawerWidth = 240;
const navItems = [{label:'over ons', link:'/over-ons'}, {label:'diensten', link:'/diensten'}, {label:'werk', link:'/werk'}, {label:'contact', link:'/contact'}];

export default function ResponsiveAppBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const currentRoute = router.pathname;
  
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', mt: '2rem', display:'relative' }}>
      <Link href="/">
        <Image src='/icons/home.svg' alt='Home icon' height={35} width={35} style={{cursor:'pointer'}} />

      </Link>

      <List>
        {navItems.map((item) => (
          <Link key={item.label} href={item.link} passHref>
            <ListItem key={item.label} disablePadding>
              <ListItemButton sx={{ textAlign: 'center' }}>
                <ListItemText 
                primary={item.label} 
                className={currentRoute === item.link ? "active-link" : ""} />
              </ListItemButton>
            </ListItem>
          </Link>
        ))}
      </List>

      <Button variant='dark' sx={{bottom:'25px', position:'absolute', left:'25px'}}>Offerte aanvragen</Button>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar component="nav" sx={{ backgroundColor: colors.white, boxShadow: 'none!important' }}>
        <Toolbar className='toolbar'>
          <Link href="/">
            <Image src='/logo-normal.svg' alt='Vedr logo normaal' height={100} width={150} style={{cursor:'pointer'}} />
          </Link>

          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            {navItems.map((item) => (
              <Link key={item.label} href={item.link} passHref>
                <Button 
                variant='text' 
                key={item.label} 
                sx={{ color: fontColor.primary }} 
                className={currentRoute === item.link ? "active-link" : ""}>
                  {item.label}
                </Button>
              </Link>
            ))}
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <Button variant='dark'>Offerte aanvragen</Button>
          </Box>

          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { md: 'none' } }}
          >
            <Image src='/icons/menu-open.svg' alt='Open hamburger menu' height={50} width={50} />
          </IconButton>
          
        </Toolbar>
      </AppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          anchor="right"
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </Box>
  );
}