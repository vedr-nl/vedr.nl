import React, { useEffect, useState } from 'react'
import * as Unicons from '@iconscout/react-unicons';
import { Box, Button, Typography } from '@mui/material';

const CarouselComponent = (props: { children: any; show: any; infiniteLoop: any }) => {
    const {children, show, infiniteLoop} = props
    const [currentIndex, setCurrentIndex] = useState(infiniteLoop ? show : 0)
    const [length, setLength] = useState(children.length)
    const [isRepeating, setIsRepeating] = useState(infiniteLoop && children.length > show)
    const [transitionEnabled, setTransitionEnabled] = useState(true)
    const [touchPosition, setTouchPosition] = useState(null)

    useEffect(() => {
        setLength(children.length)
        setIsRepeating(infiniteLoop && children.length > show)
    }, [children, infiniteLoop, show])

    useEffect(() => {
        if (isRepeating) {
            if (currentIndex === show || currentIndex === length) {
                setTransitionEnabled(true)
            }
        }
    }, [currentIndex, isRepeating, show, length])

    const next = () => {
        if (isRepeating || currentIndex < (length - show)) {
            setCurrentIndex((prevState: number) => prevState + 1)
        }
    }

    const prev = () => {
        if (isRepeating || currentIndex > 0) {
            setCurrentIndex((prevState: number) => prevState - 1)
        }
    }

    const handleTouchStart = (e:any) => {
        const touchDown = e.touches[0].clientX
        setTouchPosition(touchDown)
    }

    const handleTouchMove = (e:any) => {
        const touchDown = touchPosition

        if(touchDown === null) {
            return
        }

        const currentTouch = e.touches[0].clientX
        const diff = touchDown - currentTouch

        if (diff > 5) {
            next()
        }

        if (diff < -5) {
            prev()
        }

        setTouchPosition(null)
    }

    const handleTransitionEnd = () => {
        if (isRepeating) {
            if (currentIndex === 0) {
                setTransitionEnabled(false)
                setCurrentIndex(length)
            } else if (currentIndex === length + show) {
                setTransitionEnabled(false)
                setCurrentIndex(show)
            }
        }
    }

    const renderExtraPrev = () => {
        let output = []
        for (let index = 0; index < show; index++) {
            output.push(children[length - 1 - index])
        }
        output.reverse()
        return output
    }

    const renderExtraNext = () => {
        let output = []
        for (let index = 0; index < show; index++) {
            output.push(children[index])
        }
        return output
    }

    return (
        <Box>
            <Box>
                <Typography variant='h2' sx={{ml:'10px', mb:'0.5rem'}}>Ons werk</Typography>
            </Box>
            <Box sx={{position:'relative'}}>
                {
                    (isRepeating || currentIndex > 0) &&
                    <Button onClick={prev} sx={{right: {xs: '-1rem',md:'6.5rem'}}} className="left-arrow">
                        <Unicons.UilArrowLeft width="40px" height="40px" style={{color:"#fff", marginTop:'3px'}} />
                    </Button>
                }
                <Box 
                className="carousel-content-wrapper"
                sx={{ width:{xs:'100vw',md:'100%'} }}
                onTouchStart={handleTouchStart} 
                onTouchMove={handleTouchMove}>
                    <Box
                        className={`carousel-content show-${show}`}
                        style={{
                            transform: `translateX(-${currentIndex * (100 / show)}%)`,
                            transition: !transitionEnabled ? 'none' : undefined,
                        }}
                        onTransitionEnd={() => handleTransitionEnd()}
                    >
                        {
                            (length > show && isRepeating) &&
                            renderExtraPrev()
                        }
                        {children}
                        {
                            (length > show && isRepeating) &&
                            renderExtraNext()
                        }
                    </Box>
                </Box>
                {
                    (isRepeating || currentIndex < (length - show)) &&
                    <Button onClick={next} sx={{right: {xs: '-6rem',md:'10px'}}} className="right-arrow">
                        <Unicons.UilArrowRight width="40px" height="40px" style={{color:"#fff", marginTop:'3px'}} />
                    </Button>
                }
            </Box>
        </Box>
    )
}

export default CarouselComponent